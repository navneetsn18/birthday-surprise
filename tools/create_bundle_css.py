import glob, os

css_files = sorted(glob.glob("assets/css/*.css"))
print(f"Combining {len(css_files)} CSS files...")

combined_css = ""

# Add font-faces first
font_face_declarations = """
@font-face {
  font-family: 'Anaktoria';
  src: url('assets/fonts/33d90539d957dc6c818b286cb33e652e.woff') format('woff');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Pony Club';
  src: url('assets/fonts/8d6ef9e0bb259abad4551072fb13083e.woff') format('woff');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Crafty Girls';
  src: url('assets/fonts/dec8bd7227e631bd8a456eefd5317a57.woff') format('woff');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Lazydog';
  src: url('assets/fonts/b5d2bdef1c502ec9b561af7b792bf388.woff') format('woff');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Railey';
  src: url('assets/fonts/533193247616ed92929e68a2bab40268.woff') format('woff');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Canva Sans';
  src: url('assets/fonts/6f33b662dba0705347f24c030f2a9c18.woff') format('woff');
  font-weight: 700;
  font-style: normal;
}
@font-face {
  font-family: 'Arimo';
  src: url('assets/fonts/834f64ff415fb8f4f5d92d8fd40507e9.woff') format('woff');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Arimo';
  src: url('assets/fonts/b07201e0e9fc452103c1c0345b0e7c1d.woff') format('woff');
  font-weight: 700;
  font-style: normal;
}
@font-face {
  font-family: 'Arimo';
  src: url('assets/fonts/711f50b3a8c00bb7e2e05ef85f982cb6.woff') format('woff');
  font-weight: 400;
  font-style: italic;
}
@font-face {
  font-family: 'Arimo';
  src: url('assets/fonts/0803f40e19a074a5520c2746a6ba3c95.woff') format('woff');
  font-weight: 700;
  font-style: italic;
}
"""

combined_css += font_face_declarations + "\n"

for f in css_files:
    with open(f) as fp:
        c = fp.read()
    # fix any ../ or _assets/ references
    c = c.replace("_assets/", "assets/")
    combined_css += f"/* === {os.path.basename(f)} === */\n" + c + "\n\n"

with open("canva-bundle.css", "w") as out:
    out.write(combined_css)

print(f"Created canva-bundle.css ({len(combined_css)} bytes)")
