/* ============================================================
   THIỆP SINH NHẬT THÓC & ĐẬU – chỉ cần sửa file này
   - Ảnh lấy trực tiếp từ Google Drive (thư mục đã chia sẻ công khai).
     Thêm ảnh: tải ảnh lên thư mục Drive, lấy ID trong link
     https://drive.google.com/file/d/<ID>/view rồi thêm 1 dòng vào album:
     { id: "<ID>", caption: "Chú thích", tags: "thoc", ratio: 0.75 }
     tags: "thoc" · "dau" · "anhem" (Hai anh em) · "canha" (Cả nhà) · "sinhnhat"
     ratio = chiều rộng / chiều cao (ảnh dọc 3:4 là 0.75)
   - Nhạc nền: xem mục music ở cuối file.
   ============================================================ */
window.CARD = {
  pageTitle: "Happy Birthday Thóc & Đậu",
  nickname: "Thóc & Đậu",
  fullName: "Bùi Thanh Phong & Bùi Thanh Danh",
  datesShort: "21.11 · 06.04",
  dad: "Bùi Văn Dự",
  mom: "Bùi Hồng Duyên",
  parentsShort: "Bố Dự & Mẹ Duyên",

  heroRibbon: "Hai anh em siêu đáng yêu",
  heroNote: "Chúc mừng sinh nhật hai anh em!",
  tagline: "Hai báu vật nhỏ của bố Dự và mẹ Duyên",

  kids: [
    {
      nickname: "Thóc",
      fullName: "Bùi Thanh Phong",
      role: "Em trai",
      birthDate: "21/11/2024",
      ageText: "2 tuổi",
      hobby: "Ô tô",
      traits: ["Thông minh", "Nghịch ngầm", "Mê ô tô"],
      description:
        "Cậu em thông minh, nghịch ngầm, lúc nào cũng có trò mới khiến cả nhà bật cười. Cứ thấy ô tô là mắt Thóc sáng rỡ!"
    },
    {
      nickname: "Đậu",
      fullName: "Bùi Thanh Danh",
      role: "Anh trai",
      birthDate: "06/04/2018",
      ageText: "8 tuổi",
      hobby: "Các con vật",
      traits: ["Ngoan ngoãn", "Nghe lời bố mẹ", "Yêu con vật"],
      description:
        "Người anh ngoan ngoãn, luôn nghe lời bố mẹ và rất yêu các con vật. Đậu là anh trai mà em Thóc luôn muốn chạy theo."
    }
  ],

  wishLabel: "Điều bố mẹ mong nhất",
  favoriteWord: "Hai anh em mình luôn thương nhau",
  loveTitle: "Lớn lên trong yêu thương",
  loveText:
    "Thóc và Đậu luôn được bố mẹ, ông bà và mọi người yêu thương, che chở. Bố mẹ mong hai anh em luôn khỏe mạnh, vui vẻ và mãi là chỗ dựa của nhau.",

  photos: {
    hero: "https://lh3.googleusercontent.com/d/1g0i9fXg2dh5sSFWQvI-EmiRmZhJOa79e=w1000",
    thoc: "https://lh3.googleusercontent.com/d/1aNOKE1sGbczL7v1pnZBL6ytqpSVt5TQ2=w800",
    thoc2: "https://lh3.googleusercontent.com/d/17zjukoD8J1h5TjenvYCJsA7L7MyiDKTy=w700",
    dau: "https://lh3.googleusercontent.com/d/1aQjwsX2KsCE8WeOwr-TyUeIQw6yrbfSB=w800",
    dau2: "https://lh3.googleusercontent.com/d/1qJe_ZW1E2n25VsnXYJDvxX-TWHsugguv=w700",
    love: "https://lh3.googleusercontent.com/d/1hnkGQrI_q82Pa5wMKxE8tlrjDrRLx2ro=w900"
  },

  albumFilters: [
    { id: "all", label: "Tất cả" },
    { id: "thoc", label: "Thóc" },
    { id: "dau", label: "Đậu" },
    { id: "anhem", label: "Hai anh em" },
    { id: "canha", label: "Cả nhà" },
    { id: "sinhnhat", label: "Sinh nhật" }
  ],

  // Ảnh đầu tiên là ảnh bìa album
  album: [
    { id: "19cBjil3JlEf2AlYe6qh5C96JTr8Seby-", caption: "Anh Đậu bên em Thóc bé xíu", tags: "anhem sinhnhat dau thoc", ratio: 0.741 },
    { id: "1g0i9fXg2dh5sSFWQvI-EmiRmZhJOa79e", caption: "Hai anh em đón sinh nhật", tags: "anhem sinhnhat dau thoc", ratio: 0.75 },
    { id: "1aQjwsX2KsCE8WeOwr-TyUeIQw6yrbfSB", caption: "Anh Đậu vui sinh nhật cùng em", tags: "anhem sinhnhat dau", ratio: 0.765 },
    { id: "1h3GUWl9iXYDj52ZcLbFDLom9Kmddbtp8", caption: "Anh em mình", tags: "anhem sinhnhat", ratio: 0.743 },
    { id: "1hnkGQrI_q82Pa5wMKxE8tlrjDrRLx2ro", caption: "Hai anh em ăn kem", tags: "anhem dau thoc", ratio: 0.75 },
    { id: "1nHcuWgliq0Fw-vRDEVkmyPqNfc43HmZU", caption: "Đêm sinh nhật lung linh", tags: "anhem sinhnhat canha", ratio: 0.558 },
    { id: "1rhYP-Y81greWmnPK27FqlZ7Ykwkvgqcp", caption: "Góc sinh nhật bóng bay", tags: "anhem sinhnhat", ratio: 0.461 },
    { id: "1gT3cSxUVKi3m0Y7dc9GcBWqat10lPq27", caption: "Thóc bên bánh sinh nhật", tags: "thoc sinhnhat", ratio: 0.461 },
    { id: "1AfVbCntl0PW_J-RGYwny24WiFxS5r0j3", caption: "Bánh sinh nhật ô tô của Thóc", tags: "thoc sinhnhat", ratio: 0.461 },
    { id: "15vbFWyDzvOaLtIyUQzjaxS0NuiLoZyLw", caption: "Thóc thổi nến", tags: "thoc sinhnhat", ratio: 0.461 },
    { id: "1fMGSam6STtJJNCQQbQGuvUGaudloNVCQ", caption: "Bác tài nhí Thóc", tags: "thoc", ratio: 0.461 },
    { id: "17zjukoD8J1h5TjenvYCJsA7L7MyiDKTy", caption: "Thóc lái ô tô", tags: "thoc", ratio: 0.75 },
    { id: "1aNOKE1sGbczL7v1pnZBL6ytqpSVt5TQ2", caption: "Nụ cười của Thóc", tags: "thoc", ratio: 0.75 },
    { id: "1abBejS35pw3O7EhXHjzWMD4gp3r8lBzs", caption: "Thóc ở trường mầm non", tags: "thoc", ratio: 0.75 },
    { id: "1ChJ8wZ-jOPxyWpHHU3nK2EyGDmRTaReW", caption: "Thóc nhận giấy khen", tags: "thoc", ratio: 0.75 },
    { id: "13wBfHeuRnWKJThFW6kk350X46LD2_DbW", caption: "Lính cứu hỏa nhí", tags: "thoc", ratio: 0.75 },
    { id: "1gDTx98BDbTdFQ968AS34XrPm02kIWJAB", caption: "Thóc cầu thủ nhí", tags: "thoc", ratio: 0.464 },
    { id: "19qa-Po-fPezgLc4k5Mbzhlm1N7SvTUxl", caption: "Thóc lè lưỡi tinh nghịch", tags: "thoc", ratio: 0.464 },
    { id: "1lD7mSckiMjJ8oY7FLRh0hXQN80ayHfQD", caption: "Cười tít mắt", tags: "thoc", ratio: 0.464 },
    { id: "1ursJ8mtkK3NJlxqB06EeapOumunl7qdv", caption: "Cưỡi ngựa nhún", tags: "thoc", ratio: 0.464 },
    { id: "1prq3rpJzk4Y3whujrmcpemH9gVkquKui", caption: "Nụ cười tươi rói", tags: "thoc", ratio: 0.563 },
    { id: "1SiZpuYsAzFmrdEvNgSKu7mtS0giCi9lb", caption: "Thóc áo khủng long", tags: "thoc", ratio: 0.464 },
    { id: "1bZDffkWArrEYm_uWCof066PvpN9Wktva", caption: "Thóc nghịch ngợm", tags: "thoc", ratio: 0.564 },
    { id: "1UEZHrOrxerdSsEm45QEpDH6OHoxPA2oE", caption: "Mải mê với đồ chơi", tags: "thoc", ratio: 1.333 },
    { id: "1bD91ajd1yU7Sc7HR1Z6-OcoOeO0df8BJ", caption: "Thóc suy tư", tags: "thoc", ratio: 0.75 },
    { id: "1WtWD5vF3SM1DEgaeRNhya_kMcckpNM6V", caption: "Thóc ở lớp", tags: "thoc", ratio: 0.75 },
    { id: "1c8RnzE1t_ehqjNeauZtTQSRIe28EHnp3", caption: "Thóc tung tăng", tags: "thoc", ratio: 0.75 },
    { id: "1DKvtNRfIzAjDUKiiefRWu88IJffAoyYY", caption: "Thóc làm dáng", tags: "thoc", ratio: 0.75 },
    { id: "1zPJhgX3nB_vzTMDW-H9OcnsJdhSzEUW6", caption: "Thóc đi chơi", tags: "thoc", ratio: 0.75 },
    { id: "1aG34dLrhc0JDOS9pR6CHvV_K1O_Q2GC4", caption: "Đi chơi hội chợ ẩm thực", tags: "thoc", ratio: 0.75 },
    { id: "1AEcoJ1l_1eAnS9yxOCjX7qkkGbVF0OIL", caption: "Thóc bên cửa sổ", tags: "thoc", ratio: 0.75 },
    { id: "1cdS4Y9s5LCaitpNKWR--9VvzTHFIMsxT", caption: "Thóc tự xúc ăn", tags: "thoc", ratio: 0.75 },
    { id: "1VBWdcGkhqRursP4PcBG2QCEKB6SDsXWh", caption: "Thóc ăn ngoan", tags: "thoc", ratio: 0.464 },
    { id: "1EQPBa2rp1LYU05QOFr74FXbnZNfZ_wfO", caption: "Giấc ngủ ngon", tags: "thoc", ratio: 0.75 },
    { id: "1Z0f27Uyy2wU0UfUlE7VkE_hh9v1O6zSo", caption: "Thóc và bạn thú bông", tags: "thoc", ratio: 0.461 },
    { id: "1y1Q4H3vpHuzsm-4ZIIT-Q4KJjQRfoB9a", caption: "Mếu máo đáng yêu", tags: "thoc", ratio: 0.461 },
    { id: "1HDyKWS6cEmO_3rrMF_S3uWe6BEdFQ2MI", caption: "Thóc đáng yêu", tags: "thoc", ratio: 0.464 },
    { id: "1J-iAVhOFnIgyhWTQb0btJC6rmWlxPb5k", caption: "Mẹ và Thóc bên bánh kem", tags: "thoc canha sinhnhat", ratio: 0.73 },
    { id: "1n0ZXDFTrIQ6Fu5aMIjwKwW1NiGJlEOsM", caption: "Bố và Thóc", tags: "thoc canha", ratio: 0.466 },
    { id: "1EX9Wb368quzyFZMUZL1xlnqYhXNBWOH1", caption: "Ôm bố thật chặt", tags: "thoc canha", ratio: 0.466 },
    { id: "1iM6Q8U1t7tCOVwHPfpiF9lc4kO3iJ__s", caption: "Chúc mừng sinh nhật Đậu", tags: "dau sinhnhat", ratio: 0.461 },
    { id: "1qJe_ZW1E2n25VsnXYJDvxX-TWHsugguv", caption: "Bánh sinh nhật thú rừng của Đậu", tags: "dau sinhnhat", ratio: 0.461 },
    { id: "1dDyKQ26CWsnI3XI8R7WZ73eJvevlA4vo", caption: "Đậu và các bạn", tags: "dau sinhnhat", ratio: 0.461 },
    { id: "13uJ3dIm36Dl0iQhL0DRo_X25iYjhMjVf", caption: "Đậu cầu thủ số 24", tags: "dau", ratio: 0.99 },
    { id: "1dGk39AKB4bIsX-Q5dMGdGj-crlbNnfEw", caption: "Đậu phụ mẹ rửa bát", tags: "dau", ratio: 0.461 },
    { id: "1gZisfOQ3J1DPvPtWrwiKxmTA_CFs38Nz", caption: "Cả nhà đi chơi", tags: "canha anhem", ratio: 0.461 },
    { id: "1WbuFse0znaM8oOL0w1vgPCXofCmFHHpw", caption: "Gia đình nhỏ", tags: "canha anhem", ratio: 1.027 }
  ],

  thanks: {
    title: "Cảm ơn mọi người",
    wish:
      "Cảm ơn ông bà, họ hàng và bạn bè đã luôn yêu thương Thóc và Đậu. Chúc hai anh em luôn mạnh khỏe, vui vẻ, ngoan ngoãn và mãi yêu thương nhau!",
    sign: "Bố Dự & Mẹ Duyên"
  },

  // Nhạc nền: hộp nhạc tự chơi bằng Web Audio – không cần file, không vướng bản quyền
  // (giai điệu Happy Birthday & Twinkle Twinkle Little Star thuộc phạm vi công cộng).
  // Muốn dùng mp3 riêng: thay bằng { drive: "<ID file trên Drive>", title: "..." }.
  music: {
    box: true,
    title: "Hộp nhạc Happy Birthday & Twinkle Twinkle",
    hint: "Chạm vào mèo để tắt / bật nhạc nhé!"
  }
};
