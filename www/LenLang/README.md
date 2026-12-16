# Starbound Arcade in LenLang

LenLang is an original language project for authoring Starbound Arcade pages and games.

The LenLang project contains `star.lenl`, LenLang modules, and a browser renderer. The main source defines:

- The Starbound Arcade landing page and theme
- The LenLang Jump game catalog entry
- Platforms, coins, and the finish goal
- Imports for arcade, platformer, keyboard, window, and 3D features

Run it locally from PowerShell:

```powershell
cd LenLang
py box/interpreter.py star.lenl
```

The interpreter opens the LenLang arcade in a local browser.
