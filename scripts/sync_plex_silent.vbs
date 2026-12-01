Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "c:\Users\Brian\Documents\antigravity\brian_theater"
WshShell.Run "node c:\Users\Brian\Documents\antigravity\brian_theater\scripts\sync_plex_library.js", 0, True
