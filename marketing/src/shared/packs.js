/* All copy used by the posters: real in-app UI strings from the
   LumiPluginBookletMaker catalogs, plus the poster headlines.
   `{n}` is replaced with the number by the renderer. */

const PACKS = {
  en: {
    ui: {
      app: "Booklet Maker",
      tools: [
        ["Merge PDF", "Combine files in your chosen order"],
        ["Split PDF", "Split after specified pages"],
        ["Booklet Maker", "Duplex imposition and binding"],
      ],
      cards: [
        ["Make a Booklet", "Reorder pages for folded, double-sided printing."],
        ["Split a PDF", "Mark page breaks and export separate files."],
        ["Merge PDFs", "Combine several PDFs into one file, in any order."],
      ],
      bt: "Booklet Settings",
      st: "Split Settings",
      mt: "Merge Settings",
      outputPaper: "Output paper",
      layout: "Layout",
      fold: "Booklet Fold",
      sectioned: "Sectioned Booklet",
      simplePair: "Simple Pair",
      pagesPerSig: "Pages per signature",
      margin: "Margin",
      gutter: "Gutter",
      padBlank: "Pad with blank page",
      cutMarks: "Add cut marks",
      splitAfter: "Split after these pages",
      splitResult: "Split Result",
      pageSequence: "Page Sequence",
      preview: "Preview the booklet",
      mergeOrder: "Merge order",
      mergeResult: "Merge Result",
      dropPdf: "Drop a PDF here or click to choose one",
      dropPdfs: "Drop PDFs here or click to choose files",
      supportsA4: "Supports A4 PDF files",
      demoPdf: "Built-in demo PDF",
      exportBooklet: "Export Booklet PDF",
      exportPdfs: "Export PDFs",
      exportMerged: "Export Merged PDF",
      pages: "{n} pages",
      pagesLabel: "Pages",
      range: "Pages {a}–{b}",
      sheets: "{n} sheets",
      printSides: "{n} print sides",
      filesN: "{n} files",
      splits: "{n} split points",
      pdfInspector: "PDF Inspector",
      onDevice: "On device",
      file: "File",
      pageSize: "Page size",
      orientation: "Orientation",
      portrait: "Portrait",
      rotation: "Rotation",
      metadata: "Metadata",
      title: "Title",
      author: "Author",
      privacy: "Your documents stay on this device. Nothing is uploaded.",
    },
    copy: {
      booklet: {
        badge: "FOLD & STAPLE",
        h1: "Print-ready\nbooklets.",
        sub: "Pages are reordered for duplex printing so you can fold the sheets and staple the spine.",
      },
      split: {
        badge: "SPLIT AT ANY PAGE",
        h1: "Split a PDF\nat any page.",
        sub: "Place cut points between pages, preview every range, and export separate files.",
      },
      merge: {
        badge: "MERGE IN ORDER",
        h1: "Merge in the\norder you want.",
        sub: "Drag files into place, then export one clean, combined document.",
      },
      inspector: {
        badge: "PDF INSPECTOR",
        h1: "Know what’s\ninside a PDF.",
        sub: "Pages, paper size, orientation and metadata — checked at a glance, on device.",
      },
    },
  },

  hans: {
    ui: {
      app: "超级小册子",
      tools: [
        ["合并 PDF", "按指定顺序合并文件"],
        ["拆分 PDF", "在指定页面之后切分"],
        ["小册子生成", "双面排版与装订"],
      ],
      cards: [
        ["制作小册子", "重新排列页面，便于双面打印后折叠。"],
        ["拆分 PDF", "标记分页位置，导出多个独立文件。"],
        ["合并 PDF", "按任意顺序把多个 PDF 合成一个文件。"],
      ],
      bt: "小册子设置",
      st: "拆分设置",
      mt: "合并设置",
      outputPaper: "输出纸张",
      layout: "版式",
      fold: "书本折叠",
      sectioned: "分帖折叠",
      simplePair: "简单并排",
      pagesPerSig: "每帖页数",
      margin: "边距",
      gutter: "装订线间距",
      padBlank: "补齐空白页",
      cutMarks: "添加裁切标记",
      splitAfter: "在这些页之后切分",
      splitResult: "拆分结果",
      pageSequence: "页面序列",
      preview: "翻页查看成品",
      mergeOrder: "合并顺序",
      mergeResult: "合并结果",
      dropPdf: "把 PDF 拖到这里，或点击选择文件",
      dropPdfs: "将 PDF 拖到这里，或点击选择文件",
      supportsA4: "支持 A4 PDF 文件",
      demoPdf: "内置演示 PDF",
      exportBooklet: "导出小册子 PDF",
      exportPdfs: "导出 PDF 文件",
      exportMerged: "导出合并后的 PDF",
      pages: "{n} 页",
      pagesLabel: "页数",
      range: "第 {a}–{b} 页",
      sheets: "{n} 张",
      printSides: "{n} 个打印面",
      filesN: "{n} 个文件",
      splits: "{n} 个拆分点",
      pdfInspector: "PDF 检查器",
      onDevice: "本机处理",
      file: "文件",
      pageSize: "纸张大小",
      orientation: "方向",
      portrait: "纵向",
      rotation: "旋转",
      metadata: "元数据",
      title: "标题",
      author: "作者",
      privacy: "你的文档保留在此设备上，不会上传任何内容。",
    },
    copy: {
      booklet: {
        badge: "折叠装订",
        h1: "排好版的小册子，\n折起来就能装订。",
        sub: "页面已为双面打印重新排序，折页、装订成册一步到位。",
      },
      split: {
        badge: "按页拆分",
        h1: "想从哪里拆，\n就从哪里拆。",
        sub: "在页间标记切分点，预览每一段范围，导出独立文件。",
      },
      merge: {
        badge: "按序合并",
        h1: "多个 PDF，\n按你想要的顺序合并。",
        sub: "拖动文件排好顺序，导出一份干净的合并文档。",
      },
      inspector: {
        badge: "PDF 检查器",
        h1: "打印之前，\n先看清文件内容。",
        sub: "页数、纸张、方向与元数据，在本机一眼确认。",
      },
    },
  },

  hant: {
    ui: {
      app: "超級小冊子",
      tools: [
        ["合併 PDF", "按指定順序合併檔案"],
        ["分割 PDF", "在指定頁面之後切分"],
        ["小冊子製作", "雙面排版與裝訂"],
      ],
      cards: [
        ["製作小冊子", "重新排列頁面，便於雙面列印後摺疊。"],
        ["拆分 PDF", "標記分頁位置，匯出多個獨立檔案。"],
        ["合併 PDF", "按任意順序把多個 PDF 合成一個檔案。"],
      ],
      bt: "小冊子設置",
      st: "拆分設置",
      mt: "合併設定",
      outputPaper: "輸出紙張",
      layout: "版面",
      fold: "書本摺疊",
      sectioned: "分帖折疊",
      simplePair: "簡單並排",
      pagesPerSig: "每帖頁數",
      margin: "邊界",
      gutter: "裝訂線間距",
      padBlank: "補滿空白頁",
      cutMarks: "新增裁切標記",
      splitAfter: "在這些頁之後切分",
      splitResult: "拆分結果",
      pageSequence: "頁面序列",
      preview: "翻頁查看成品",
      mergeOrder: "合併順序",
      mergeResult: "合併結果",
      dropPdf: "將 PDF 拖曳至此，或點選選擇檔案",
      dropPdfs: "將 PDF 拖到這裡，或按一下選擇檔案",
      supportsA4: "支援 A4 PDF 檔案",
      demoPdf: "內建示範 PDF",
      exportBooklet: "匯出小冊子 PDF",
      exportPdfs: "導出 PDF 文件",
      exportMerged: "輸出合併後的 PDF",
      pages: "{n} 頁",
      pagesLabel: "頁數",
      range: "第 {a}–{b} 頁",
      sheets: "{n} 張",
      printSides: "{n} 個列印面",
      filesN: "{n} 個檔案",
      splits: "{n} 個拆分點",
      pdfInspector: "PDF 檢查器",
      onDevice: "本機處理",
      file: "檔案",
      pageSize: "紙張大小",
      orientation: "方向",
      portrait: "直向",
      rotation: "旋轉",
      metadata: "中繼資料",
      title: "標題",
      author: "作者",
      privacy: "你的文件會保留在此裝置上，不會上傳任何內容。",
    },
    copy: {
      booklet: {
        badge: "摺疊裝訂",
        h1: "排好版的小冊子，\n摺起來就能裝訂。",
        sub: "頁面已為雙面列印重新排序，摺頁、裝訂成冊一次完成。",
      },
      split: {
        badge: "依頁分割",
        h1: "想從哪裡分割，\n就從哪裡分割。",
        sub: "在頁間標記分割點，預覽每一段範圍，匯出獨立檔案。",
      },
      merge: {
        badge: "依序合併",
        h1: "多個 PDF，\n依你想要的順序合併。",
        sub: "拖動檔案排好順序，匯出一份乾淨的合併文件。",
      },
      inspector: {
        badge: "PDF 檢查器",
        h1: "列印之前，\n先看清檔案內容。",
        sub: "頁數、紙張、方向與中繼資料，在本機一眼確認。",
      },
    },
  },

  ja: {
    copy: {
      booklet: {
        badge: "折って綴じる",
        h1: "折って、綴じる。\n印刷できる冊子に。",
        sub: "両面印刷用にページを並べ替えるので、折って背を綴じるだけ。",
      },
      split: {
        badge: "ページで分割",
        h1: "好きなページで、\nすっきり分割。",
        sub: "ページ間をタップして分割点を置き、範囲ごとに書き出せます。",
      },
      merge: {
        badge: "順番どおりに結合",
        h1: "PDF を、\n思いどおりの順番で。",
        sub: "ファイルを並べ替えて、きれいな 1 つの文書に書き出します。",
      },
      inspector: {
        badge: "PDF インスペクタ",
        h1: "印刷の前に、\n中身を確かめる。",
        sub: "ページ数、用紙、向き、メタデータを端末上でひと目確認。",
      },
    },
  },

  ko: {
    copy: {
      booklet: {
        badge: "접고 제본",
        h1: "접어서 묶으면\n바로 책자로.",
        sub: "양면 인쇄에 맞게 페이지를 재정렬해, 접고 제본하기만 하면 됩니다.",
      },
      split: {
        badge: "페이지 단위 분할",
        h1: "원하는 페이지에서\n정확히 나누세요.",
        sub: "페이지 사이에 분할점을 두고, 범위를 확인해 파일로 내보냅니다.",
      },
      merge: {
        badge: "순서대로 병합",
        h1: "여러 PDF를\n원하는 순서로 하나로.",
        sub: "파일을 끌어 순서를 정하고, 깔끔한 문서 하나로 내보냅니다.",
      },
      inspector: {
        badge: "PDF 검사기",
        h1: "인쇄 전에,\n내용부터 확인하세요.",
        sub: "페이지 수, 용지, 방향, 메타데이터를 기기에서 한눈에 확인.",
      },
    },
  },

  de: {
    copy: {
      booklet: {
        badge: "FALZEN & HEFTEN",
        h1: "Falzen, heften,\nfertig.",
        sub: "Seiten werden für den Duplexdruck umsortiert — falzen und am Bund heften.",
      },
      split: {
        badge: "AN JEDER SEITE TEILEN",
        h1: "Teilen, wo\nSie wollen.",
        sub: "Trennpunkte zwischen Seiten setzen, Bereiche prüfen, einzelne Dateien exportieren.",
      },
      merge: {
        badge: "IN REIHENFOLGE FÜHREN",
        h1: "PDFs in Ihrer\nReihenfolge.",
        sub: "Dateien anordnen und ein sauberes, zusammengeführtes Dokument exportieren.",
      },
      inspector: {
        badge: "PDF-INSPEKTOR",
        h1: "Erst prüfen,\ndann drucken.",
        sub: "Seiten, Format, Ausrichtung und Metadaten — auf einen Blick, direkt auf dem Gerät.",
      },
    },
  },

  fr: {
    copy: {
      booklet: {
        badge: "PLIAGE & RELIURE",
        h1: "Pliés, agrafés,\nprêts à lire.",
        sub: "Les pages sont réordonnées pour l’impression recto-verso : pliez, puis agrafez la reliure.",
      },
      split: {
        badge: "COUPE À LA PAGE",
        h1: "Coupez à la\npage voulue.",
        sub: "Placez des points entre les pages, vérifiez chaque plage, exportez des fichiers séparés.",
      },
      merge: {
        badge: "FUSION ORDONNÉE",
        h1: "Fusionnez dans\nl’ordre voulu.",
        sub: "Réorganisez les fichiers, puis exportez un document unique et propre.",
      },
      inspector: {
        badge: "INSPECTEUR PDF",
        h1: "Voyez avant\nd’imprimer.",
        sub: "Pages, format, orientation et métadonnées — vérifiés d’un coup d’œil, sur l’appareil.",
      },
    },
  },

  es: {
    copy: {
      booklet: {
        badge: "PLEGAR Y GRAPAR",
        h1: "Plega, grapa,\nlisto.",
        sub: "Las páginas se reordenan para impresión a doble cara: pliega las hojas y grapa el lomo.",
      },
      split: {
        badge: "DIVISIÓN EXACTA",
        h1: "Divide en la\npágina exacta.",
        sub: "Marca cortes entre páginas, revisa cada rango y exporta archivos separados.",
      },
      merge: {
        badge: "COMBINA EN ORDEN",
        h1: "Combina en el\norden que quieras.",
        sub: "Arrastra los archivos, ajusta el orden y exporta un único documento limpio.",
      },
      inspector: {
        badge: "INSPECTOR DE PDF",
        h1: "Mira antes\nde imprimir.",
        sub: "Páginas, tamaño, orientación y metadatos: todo a la vista, en el dispositivo.",
      },
    },
  },
};

/* LumiPluginBookletMaker ships English and Chinese strings only; on ja/ko/de/fr/es
   the app itself renders English, so these posters reuse the English in-app UI
   instead of depicting translations that don't exist. Poster copy stays localized. */
for (const lang of ["ja", "ko", "de", "fr", "es"]) {
  PACKS[lang].ui = PACKS.en.ui;
}
