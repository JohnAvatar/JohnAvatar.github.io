# Run once (python3 assets/get-images.py) to copy your images off GoDaddy into images/
import os, re, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
for name, key in re.findall(r"img\('([^']+)','([0-9a-f]+)'\)", open('data.js', encoding='utf-8').read()):
    url = f'https://nebula.wsimg.com/{key}?AccessKeyId=D378DCCBFD31E6025D06&disposition=0&alloworigin=1'
    urllib.request.urlretrieve(url, 'images/' + name)
    print('saved', name)
