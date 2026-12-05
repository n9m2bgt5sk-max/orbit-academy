# Writes sw.js with the list of files to cache and a version hash of their contents.
import hashlib, json, os, sys
root = sys.argv[1]
files, h = [], hashlib.sha256()
for d, _, fs in sorted(os.walk(root)):
    if '/dev' in d or '/.git' in d: continue
    for f in sorted(fs):
        rel = os.path.relpath(os.path.join(d, f), root).replace(os.sep, '/')
        if rel in ('sw.js', 'sw.template.js', 'package.json', 'REVIEW.md', 'QUESTIONS.md', 'README.md', 'LICENSE', '.nojekyll') or rel.startswith('tools/') or rel.startswith('.'): continue
        files.append('./' + rel); h.update(rel.encode()); h.update(open(os.path.join(d, f), 'rb').read())
files.insert(0, './')
ver = 'oa-' + h.hexdigest()[:12]
tpl = open(os.path.join(root, 'sw.template.js')).read()
open(os.path.join(root, 'sw.js'), 'w').write(tpl.replace('__VERSION__', ver).replace('__FILES__', json.dumps(files, indent=1)))
print(ver, len(files), 'files')
