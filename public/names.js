(() => {
  function stripVietnameseTones(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  const VI_SINGLE_NAMES = [
    'An', 'Ân', 'Anh', 'Ánh',
    'Bách', 'Bảo', 'Bình', 'Bích',
    'Cảnh', 'Châu', 'Chi', 'Chí', 'Chiến', 'Chung', 'Công', 'Cường',
    'Dân', 'Danh', 'Đào', 'Đạt', 'Diệp', 'Điệp', 'Định', 'Đông', 'Đồng', 'Đức', 'Dung', 'Dũng', 'Dương', 'Duy',
    'Giang',
    'Hà', 'Hạ', 'Hải', 'Hân', 'Hằng', 'Hạnh', 'Hào', 'Hảo', 'Hậu', 'Hiền', 'Hiển', 'Hiếu', 'Hoa', 'Hòa', 'Hoài', 'Hoàn', 'Hoàng', 'Hồng', 'Huấn', 'Huệ', 'Hùng', 'Hưng', 'Hương', 'Hường', 'Hướng', 'Huy', 'Huyền',
    'Khang', 'Khanh', 'Khánh', 'Khiêm', 'Khoa', 'Khôi', 'Kiên', 'Kiệt', 'Kim', 'Kỳ',
    'Lâm', 'Lam', 'Lan', 'Lân', 'Linh', 'Liên', 'Lộc', 'Lợi', 'Long', 'Luân', 'Ly',
    'Mai', 'Mạnh', 'Minh', 'My', 'Mỹ',
    'Nam', 'Nga', 'Ngà', 'Ngân', 'Nghĩa', 'Ngọc', 'Nguyên', 'Nguyễn', 'Nhân', 'Nhàn', 'Nhật', 'Nhi', 'Nhiên', 'Nhung', 'Như',
    'Oanh',
    'Phát', 'Phi', 'Phong', 'Phú', 'Phúc', 'Phước', 'Phương', 'Phượng',
    'Quân', 'Quang', 'Quảng', 'Quốc', 'Quý', 'Quỳnh',
    'Sang', 'Sáng', 'Sinh', 'Sơn',
    'Tài', 'Tâm', 'Tân', 'Tấn', 'Tây', 'Thạch', 'Thái', 'Thắng', 'Thanh', 'Thành', 'Thảo', 'Thầy', 'Thiện', 'Thiên', 'Thịnh', 'Thơ', 'Thông', 'Thư', 'Thu', 'Thuận', 'Thùy', 'Thủy', 'Thúy', 'Tiên', 'Tiến', 'Tín', 'Toàn', 'Trâm', 'Trân', 'Trần', 'Trang', 'Trí', 'Triết', 'Trinh', 'Trọng', 'Trúc', 'Trung', 'Trường', 'Tú', 'Tuân', 'Tuấn', 'Tùng', 'Tuyền', 'Tuyết',
    'Uy', 'Uyên',
    'Vân', 'Văn', 'Vi', 'Vĩ', 'Việt', 'Vinh', 'Vĩnh', 'Vũ', 'Vương', 'Vy', 'Vỹ',
    'Xuân',
    'Yến', 'Yên',
    'Cô',
  ];

  const VI_COMPOUND_NAMES = [
    'Minh Anh', 'Tú Anh', 'Đức Anh', 'Phương Anh', 'Ngọc Ánh', 'Tuấn Anh', 'Hoàng Anh', 'Lan Anh',
    'Anh Dũng', 'Minh Dũng', 'Tiến Dũng', 'Quốc Dũng',
    'Gia Bảo', 'Gia Huy', 'Khánh Linh', 'Thùy Linh', 'Phương Linh', 'Diệu Linh',
    'Bảo Ngọc', 'Minh Ngọc', 'Quang Minh', 'Nhật Minh', 'Hoàng Nam', 'Hải Đăng',
    'Trung Kiên', 'Thanh Trúc', 'Thảo Vy', 'Hà My', 'Thu Hà', 'Thảo Nguyên',
    'Thầy Tùng', 'Cô Hoa', 'Cô Linh',
  ];

  const VI_LETTERS = ['A', 'B', 'C', 'D', 'G', 'H', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'S', 'T', 'U', 'V', 'X', 'Y'];

  function getLettersList() {
    return VI_LETTERS;
  }

  function getNamesByLetter(letter, extraNames = []) {
    const target = stripVietnameseTones(letter).slice(0, 1);
    if (!target) return [];
    const pool = Array.from(new Set([...extraNames, ...VI_SINGLE_NAMES, ...VI_COMPOUND_NAMES]));
    return pool
      .filter((name) => stripVietnameseTones(name).startsWith(target))
      .sort((a, b) => stripVietnameseTones(a).localeCompare(stripVietnameseTones(b)));
  }

  function _applyWordCasing(rawWords, replacementWord) {
    const prefixWords = rawWords.slice(0, -1).map((w) => {
      const normW = stripVietnameseTones(w);
      const exactSingle = VI_SINGLE_NAMES.find((item) => stripVietnameseTones(item) === normW);
      return exactSingle || w;
    });
    return [...prefixWords, replacementWord].join(' ').trim();
  }

  function suggestVietnameseNames(rawInput, extraNames = []) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) return [];

    const normFull = stripVietnameseTones(trimmed);
    const words = trimmed.split(/\s+/);
    const lastWord = words[words.length - 1] || '';
    const normLast = stripVietnameseTones(lastWord);

    const results = [];
    const seen = new Set();

    const addOption = (label, value) => {
      const key = `${label}::${value}`;
      if (seen.has(key)) return;
      seen.add(key);
      results.push({ label, value });
    };

    // 1. Ưu tiên khớp chính xác cả cụm hoặc từ cuối đang gõ (VD: "dung" -> Dung, Dũng)
    if (normLast) {
      const wordPool = Array.from(new Set([...VI_SINGLE_NAMES]));
      const exactWords = wordPool.filter((w) => stripVietnameseTones(w) === normLast);
      for (const w of exactWords) {
        const fullValue = words.length > 1 ? _applyWordCasing(words, w) : w;
        addOption(fullValue, fullValue);
      }
    }

    // 2. Khớp tên đầy đủ (tên ghép hoặc tên đã lưu)
    const fullPool = Array.from(new Set([...extraNames, ...VI_COMPOUND_NAMES]));
    const fullMatches = fullPool
      .filter((name) => {
        const n = stripVietnameseTones(name);
        return n === normFull || n.startsWith(normFull) || n.includes(normFull);
      })
      .sort((a, b) => {
        const na = stripVietnameseTones(a);
        const nb = stripVietnameseTones(b);
        const aExact = na === normFull ? 0 : na.startsWith(normFull) ? 1 : 2;
        const bExact = nb === normFull ? 0 : nb.startsWith(normFull) ? 1 : 2;
        if (aExact !== bExact) return aExact - bExact;
        return a.localeCompare(b);
      });

    for (const m of fullMatches) {
      addOption(m, m);
    }

    // 3. Khớp tiền tố của từ cuối đang gõ (VD: "du" -> Dương, Duy)
    if (normLast) {
      const wordPool = Array.from(new Set([...VI_SINGLE_NAMES]));
      const prefixWords = wordPool.filter((w) => {
        const nw = stripVietnameseTones(w);
        return nw !== normLast && nw.startsWith(normLast);
      });

      for (const w of prefixWords) {
        const fullValue = words.length > 1 ? _applyWordCasing(words, w) : w;
        addOption(fullValue, fullValue);
      }
    }

    return results.slice(0, 14);
  }

  window.VietnameseNameHelper = {
    stripVietnameseTones,
    getLettersList,
    getNamesByLetter,
    suggestVietnameseNames,
  };
})();
