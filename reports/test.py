from playwright.sync_api import sync_playwright
from xml.etree import ElementTree
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 t=b.new_page(reduced_motion='reduce')
 t.on('pageerror',lambda e:print('JS ERROR',e))
 root='http://127.0.0.1:3005'
 for loc in ElementTree.fromstring(t.request.get(root+'/sitemap.xml').body()).iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc'):
  u=loc.text.replace('http://localhost:3000',root)
  assert t.goto(u).status==200
  assert t.locator('html').get_attribute('lang')==('ml' if '/ml' in u else 'en')
  assert t.locator('h1').count()==1
  assert t.locator('meta[name=robots]').get_attribute('content').startswith('noindex')
  for section in ['home','about','courses','learner-license','road-signs','gallery','contact','privacy-policy']:
   assert t.locator('#'+section).count()==1
  for w in [320,360,375,390,414,768,1024,1440,1920]:
   t.set_viewport_size(dict(width=w,height=860))
   t.evaluate('async()=>{await document.fonts.ready;for(let im of document.images)im.loading="eager"}')
   t.wait_for_function('[...document.images].every(im=>im.complete&&im.naturalWidth)')
   assert t.evaluate('document.documentElement.scrollWidth')<=w,(u,w)
   if u in [root+'/',root+'/ml'] and w in [390,1440]:
    t.screenshot(path='reports/'+('ML' if '/ml' in u else 'EN')+str(w)+'.png')
  print(u,'9 widths passed')
 for lang in ['', '/ml']:
  t.set_viewport_size(dict(width=360,height=800))
  t.goto(root+lang+'/#contact' if not lang else root+lang+'#contact')
  t.locator('.mobile button').click()
  assert t.locator('.mobile nav').is_visible()
  t.locator('.mobile nav a[href="#contact"]').click()
  assert not t.locator('.mobile nav').is_visible()
  t.locator('.mobile button').click()
  t.keyboard.press('Escape')
  assert not t.locator('.mobile nav').is_visible()
  t.locator('input').nth(0).fill('Test')
  t.locator('input').nth(1).fill('123')
  assert not t.locator('form').evaluate('f=>f.checkValidity()')
  t.locator('input').nth(1).fill('6000000000')
  t.locator('form button').click()
  assert 'Test' in t.locator('textarea[readonly]').input_value()
  assert t.locator('a[href^="tel:"],a[href*="wa.me"],iframe').count()==0
  t.goto(root+lang+'/#road-signs' if not lang else root+lang+'#road-signs')
  for n in [1,0,2,0,1]: t.locator('.choice').nth(n).click()
  assert '5 / 5' in t.locator('#road-signs .panel h3').inner_text()
  t.locator('#road-signs .panel button').click()
  assert t.locator('.choice').count()==3
  for v in ['car-driving','two-wheeler']:assert t.request.get(root+lang+'/courses/'+v).status==404
 print('Both languages passed menu, form, quiz and publication checks')
