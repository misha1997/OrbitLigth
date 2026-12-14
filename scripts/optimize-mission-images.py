"""Regenerate responsive mission images and their manifest (requires Pillow)."""
from PIL import Image, ImageOps
from pathlib import Path
import json
project = Path(__file__).resolve().parents[1]
root = project / 'my-app/public'
manifest={}
total_original=total_optimized=0
missions = ['juno','chandra','tess','messenger','magellan','bepicolombo','hayabusa2','swift','euclid','fermi','soho']
parker_photos = ['parker_probe', 'parker_corona_hd', 'launch', 'encapsulation', 'shield_installation']
groups = [(root/mission).rglob('*') for mission in missions]
groups.append([root/'parker/images'/f'{file}.jpg' for file in parker_photos])
for sources in groups:
    for source in sources:
        if source.suffix.lower() not in ['.jpg','.jpeg','.png']: continue
        with Image.open(source) as im:
            im=ImageOps.exif_transpose(im).convert('RGB')
            outputs=[]
            for label,size in [('thumb',480),('display',1280)]:
                out=source.with_name(source.stem+'.'+label+'.webp')
                image=im.copy(); image.thumbnail((size,size))
                image.save(out,'WEBP',quality=80,method=6)
                outputs.append('/'+out.relative_to(root).as_posix())
            manifest['/'+source.relative_to(root).as_posix()]={'thumbnail':outputs[0],'display':outputs[1],'width':im.width,'height':im.height}
            total_original+=source.stat().st_size
            total_optimized+=source.with_name(source.stem+'.thumb.webp').stat().st_size
(project / 'my-app/src/data/missionMedia.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'{len(manifest)} assets; originals {total_original/1e6:.2f} MB; thumbnails {total_optimized/1e6:.2f} MB')
