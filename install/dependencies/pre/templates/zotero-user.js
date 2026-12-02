// Template:
// install/dependencies/pre/zotero.sh renders it into
// .zotero/zotero/default/user.js (gitignored, linked into the Zotero profile),
// replacing @HOME@ with the home directory, since prefs can't expand ~ or $HOME.
// Edit this file, then run install/dependencies/pre/zotero.sh and restart Zotero.
//
// Zotero applies user.js on every start, overriding prefs.js. A setting changed
// in the GUI is reset on the next start unless its line from prefs.js is copied here.
//
// Not included:
// - Better BibTeX auto-exports: 

// Allow plugins dropped into the profile's extensions/ folder (by the
// zoteroPlugins.py install script) without a manual confirmation.
// Default is 15 (all scopes); 14 clears only the profile scope (1).
user_pref("extensions.autoDisableScopes", 14);

// Attachments: in ~/Literature (synced with Syncthing)
user_pref("extensions.zotero.baseAttachmentPath", "@HOME@/Literature");
user_pref("extensions.zotero.saveRelativeAttachmentPath", true);
user_pref("extensions.zotero.autoRenameFiles.linked", true);
user_pref("extensions.zotmoov.dst_dir", "@HOME@/Literature");
// Delete the linked file from disk when its attachment is permanently deleted
// (i.e. when it is removed from Zotero's trash, not when it is moved to the trash)
user_pref("extensions.zotmoov.delete_files", true);

// Sync: library data via Zotero Sync, files via Syncthing only.
// No file upload to Zotero Storage, and no automatic web page snapshots
user_pref("extensions.zotero.sync.storage.enabled", false);
user_pref("extensions.zotero.automaticSnapshots", false);

// Export / Quick Copy (Better BibTeX)
user_pref("extensions.zotero.export.quickCopy.setting", "export=ca65189f-8815-4afe-8c8b-8c7c15f0edca");
user_pref("extensions.zotero.export.translatorSettings", "{\"exportNotes\":false,\"exportFileData\":false,\"useJournalAbbreviation\":false,\"keepUpdated\":true,\"worker\":true,\"includeAnnotations\":false}");

// Better BibTeX
user_pref("extensions.zotero.translators.better-bibtex.citekeyFormat", "auth.lower + year + shorttitle(1, 1).lower");
user_pref("extensions.zotero.translators.better-bibtex.citekeyFormatEditing", "auth.lower + year + shorttitle(1, 1).lower");
user_pref("extensions.zotero.translators.better-bibtex.fillKeyAfter", 1);
user_pref("extensions.zotero.translators.better-bibtex.DOIandURL", "doi");
user_pref("extensions.zotero.translators.better-bibtex.bibtexURL", "url");
user_pref("extensions.zotero.translators.better-bibtex.exportTitlecase", "-title");
user_pref("extensions.zotero.translators.better-bibtex.journalAbbreviation", "auto");
user_pref("extensions.zotero.translators.better-bibtex.language", "language");
user_pref("extensions.zotero.translators.better-bibtex.skipFields", "abstract, address, file, keywords, issn, isbn, note, copyright, language, langid, month, shorttitle");
user_pref("extensions.zotero.translators.better-bibtex.verbatimFields", "url,doi,file,pdf,ids,eprint,verb?,groups,citeulike-linkout-?*,bdsk-url-?*,keywords");
user_pref("extensions.zotero.translators.better-bibtex.postscript", "if (!reference.has.url) {\n  reference.remove('urldate');\n}");
user_pref("extensions.zotero.translators.better-bibtex.baseAttachmentPath", "@HOME@/Literature");
