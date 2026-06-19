// ==========================================================================
// 호북 (HoBook) - 고려대학교 학생 전용 중고 교재 거래 플랫폼 (GitHub Pages 버전)
// app.js (상태 관리, 데이터, 렌더링 및 모킹 비즈니스 로직)
// ==========================================================================

// --- 1. 고려대학교 단과대학 & 학과 모의 데이터 정의 ---
const COLLEGES_DATA = {
  "경영대학": ["경영학과"],
  "공과대학": ["화공생명공학과", "신소재공학부", "건축사회환경공학부", "기계공학과", "산업경영공학부", "전기전자공학부"],
  "정경대학": ["정치외교학과", "경제학과", "행정학과", "통계학과"],
  "인문대학": ["국어국문학과", "철학과", "사학과", "영어영문학과", "심리학과"],
  "정보대학": ["컴퓨터학과", "데이터과학과"],
  "이과대학": ["수학과", "물리학과", "화학과", "지구환경과학과"],
  "생명과학대학": ["생명과학부", "생명공학부", "식품자원경제학과"]
};

const CAMPUS_SPOTS = [
  { id: "spot1", name: "중앙광장 지하", x: 35, y: 55, tag: "인문계", desc: "본관 앞 잔디밭 아래 지하 광장. 유니스토어 매장 입구나 서점 앞 근처에서 만나기 편리합니다." },
  { id: "spot2", name: "하나스퀘어 지하", x: 70, y: 40, tag: "자연계", desc: "자연계 캠퍼스의 중심지. 중앙 편의점 입구 및 라운지 테이블 주변이 거래 1순위 장소입니다." },
  { id: "spot3", name: "민주광장", x: 42, y: 40, tag: "공통", desc: "교양관 앞 광장 벤치 근처. 유동인구가 많아 대낮 대면 거래를 하기에 안전하고 최적입니다." },
  { id: "spot4", name: "신공학관 로비", x: 82, y: 25, tag: "자연계", desc: "공대 학생들의 주 활동지. 1층 로비 자판기 옆 테이블이나 과사무실 근처에서 신속한 거래 가능." },
  { id: "spot5", name: "안암역 2번 출구", x: 50, y: 80, tag: "외부", desc: "개운사 방향 2번 출구 앞. 하교 시 또는 주말에 거래 약속을 잡기에 가장 명확한 장소입니다." }
];

// --- 2. 초기 로드용 도서 목록 모의 데이터 ---
const INITIAL_BOOKS = [
  {
    id: "book-1",
    title: "맨큐의 경제학 (Principles of Economics) 제9판",
    isbn: "9791189999999",
    author: "N. Gregory Mankiw",
    publisher: "Cengage Learning",
    pubYear: "2021년 개정판",
    college: "정경대학",
    dept: "경제학과",
    course: "경제학원론 (1)",
    professor: "최경제 교수",
    priceOriginal: 48000,
    priceSelling: 24000,
    condition: "A",
    spots: ["중앙광장 지하", "안암역 2번 출구"],
    description: "한 학기 동안 경제학원론 교재로 유용하게 썼습니다. 3~4개 장에 연필로 줄친 흔적이 약간 있으나 겉표지는 완전 새 것 같고 필기도 거의 없어요! 중앙광장에서 거래 원합니다.",
    seller: "senior_ku@korea.ac.kr",
    sellerTemp: 37.5,
    sellerReviews: [
      { rating: 5, tags: ["시간 약속을 잘 지켜요", "책 상태가 설명과 같아요"], comment: "책 상태 좋았고 약속시간도 잘 지키셨어요!" }
    ],
    status: "available", // available, completed
    date: "2026-06-18",
    wished: false
  },
  {
    id: "book-2",
    title: "일반물리학 (Fundamentals of Physics) 11판 (상)",
    isbn: "9791190217032",
    author: "David Halliday, Robert Resnick",
    publisher: "텍스트북스",
    pubYear: "2020년 11판",
    college: "이과대학",
    dept: "물리학과",
    course: "일반물리학및실험 I",
    professor: "박물리 교수",
    priceOriginal: 42000,
    priceSelling: 28000,
    condition: "S",
    spots: ["하나스퀘어 지하", "신공학관 로비"],
    description: "미개봉 수강 철회 도서입니다. 구매 후 비닐만 뜯고 단 한 페이지도 펴보지 않아 낙서, 필기, 모서리 접힘 전혀 없는 완전 신품급입니다. 과도 앞 하나스퀘어 지하에서 직거래 원해요.",
    seller: "phys_king@korea.ac.kr",
    sellerTemp: 39.2,
    sellerReviews: [
      { rating: 5, tags: ["친절하고 매너가 좋아요", "좋은 책을 싸게 주셨어요"], comment: "엄청 친절하시고 포장까지 깔끔하게 해서 주셨습니다." }
    ],
    status: "available",
    date: "2026-06-19",
    wished: false
  },
  {
    id: "book-3",
    title: "컴퓨터 구조 및 설계: MIPS 개정 6판",
    isbn: "9791156645368",
    author: "David A. Patterson, John L. Hennessy",
    publisher: "한빛아카데미",
    pubYear: "2022년 번역본",
    college: "정보대학",
    dept: "컴퓨터학과",
    course: "컴퓨터구조",
    professor: "이컴공 교수",
    priceOriginal: 39000,
    priceSelling: 15000,
    condition: "B",
    spots: ["하나스퀘어 지하", "민주광장"],
    description: "컴퓨터학과 전공필수 교재입니다. 책 밑줄과 연필 필기감이 다소 있습니다. 감안하여 아주 저렴하게 올리니 가볍게 공부하실 공대 후배님께 드립니다. 하나스퀘어에서 편하게 거래해요.",
    seller: "coding_tiger@korea.ac.kr",
    sellerTemp: 36.5,
    sellerReviews: [],
    status: "available",
    date: "2026-06-17",
    wished: false
  },
  {
    id: "book-4",
    title: "경영학원론 (Principles of Management)",
    isbn: "9788957321234",
    author: "김경영, 박경영",
    publisher: "법문사",
    pubYear: "2023년 개정 5판",
    college: "경영대학",
    dept: "경영학과",
    course: "경영학원론",
    professor: "임경영 교수",
    priceOriginal: 35000,
    priceSelling: 18000,
    condition: "A",
    spots: ["중앙광장 지하"],
    description: "경영학과 새내기 필수 교재입니다. 중간고사 범위까지만 형광펜 필기가 일부 있고 기말고사 범위 이후는 매우 깨끗합니다. 중앙광장 지하 서점 근처에서 평일 12시~3시 사이에 직거래 가능합니다.",
    seller: "biz_pro@korea.ac.kr",
    sellerTemp: 38.0,
    sellerReviews: [
      { rating: 5, tags: ["답장이 빨라요", "시간 약속을 잘 지켜요"], comment: "빠른 답장 감사드립니다." }
    ],
    status: "available",
    date: "2026-06-19",
    wished: false
  },
  {
    id: "book-5",
    title: "대학 미적분학 (Calculus) 9판",
    isbn: "9791160734287",
    author: "James Stewart",
    publisher: "북스힐",
    pubYear: "2021년 9판",
    college: "이과대학",
    dept: "수학과",
    course: "미적분학및연습 I",
    professor: "정수학 교수",
    priceOriginal: 45000,
    priceSelling: 20000,
    condition: "C",
    spots: ["하나스퀘어 지하", "민주광장"],
    description: "연습 문제 풀이 부분에 필기가 매우 많습니다. 표지 모서리가 약간 해졌지만 책장을 넘기거나 공부하는 데에는 전혀 지장이 없습니다. 저렴하게 미적분학 공부하실 분 연락주세요.",
    seller: "math_tiger@korea.ac.kr",
    sellerTemp: 35.8,
    sellerReviews: [
      { rating: 3, tags: [], comment: "책 상태가 조금 사용감이 많았지만 가격이 저렴해서 괜찮아요." }
    ],
    status: "available",
    date: "2026-06-16",
    wished: false
  }
];

// --- 3. 초기 로드용 구매 요청(구해요) 모의 데이터 ---
const INITIAL_REQUESTS = [
  {
    id: "req-1",
    title: "일반화학실험 (제8판)",
    author: "고려대학교 화학과 교재편찬위원회",
    professor: "최화학 교수",
    priceRange: "10,000원 선 희망",
    dept: "화학과",
    notes: "이번 학기 교양 필수 화학실험 교재 구합니다! 필기 흔적이 많아도 실험 보고서 작성용으로만 쓸 거라 상관없어요. 안암역 3번 출구 근처 원합니다.",
    user: "freshman_tiger@korea.ac.kr",
    date: "2026-06-19"
  },
  {
    id: "req-2",
    title: "C++로 구현하는 자료구조",
    author: "Ellis Horowitz",
    professor: "이컴공 교수",
    priceRange: "15,000원 전후",
    dept: "컴퓨터학과",
    notes: "컴퓨터학과 전필 교재 구해요. 상태가 깨끗했으면 좋겠고 하나스퀘어 지하에서 직거래 가능하신 분이면 좋겠습니다.",
    user: "data_structure@korea.ac.kr",
    date: "2026-06-18"
  }
];

// --- 4. 전역 애플리케이션 상태 객체 ---
let state = {
  currentUser: null,           // { email: 'abc@korea.ac.kr', temp: 36.5 }
  activeTab: "home",           // home, requests, map, chats
  books: [],                   // 전체 판매 중/완료 도서
  requests: [],                // 구해요 글 목록
  chats: [],                   // 가상 1:1 채팅방 목록
  wishlist: [],                // 찜한 도서 ID 배열
  selectedBook: null,          // 상세 보기 모달용
  activeChatRoomId: null,      // 현재 포커스된 채팅방 ID
  selectedSpotId: "spot1",     // 캠퍼스 맵에서 선택된 스폿 ID
  authTimer: null,
  authTimerSeconds: 180
};

// ==========================================================================
// 초기화 & 상태 로드
// ==========================================================================
function initApp() {
  // 로컬 스토리지로부터 데이터 복구 혹은 초기화
  state.currentUser = JSON.parse(localStorage.getItem("hobook_user")) || null;
  state.books = JSON.parse(localStorage.getItem("hobook_books")) || INITIAL_BOOKS;
  state.requests = JSON.parse(localStorage.getItem("hobook_requests")) || INITIAL_REQUESTS;
  state.chats = JSON.parse(localStorage.getItem("hobook_chats")) || [];
  state.wishlist = JSON.parse(localStorage.getItem("hobook_wishlist")) || [];

  // 로컬 스토리지 초기 상태 백업
  saveToLocalStorage();

  // 첫 화면 라우팅
  if (!state.currentUser) {
    showScreen("auth-screen");
    initAuthFlow();
  } else {
    showScreen("main-layout");
    updateMyProfileDisplay();
    switchTab("home");
  }

  // 전역 이벤트 리스너 등록
  registerGlobalEventListeners();
  
  // Lucide 아이콘 초기화
  lucide.createIcons();
}

function saveToLocalStorage() {
  localStorage.setItem("hobook_user", JSON.stringify(state.currentUser));
  localStorage.setItem("hobook_books", JSON.stringify(state.books));
  localStorage.setItem("hobook_requests", JSON.stringify(state.requests));
  localStorage.setItem("hobook_chats", JSON.stringify(state.chats));
  localStorage.setItem("hobook_wishlist", JSON.stringify(state.wishlist));
}

// 화면 전환
function showScreen(screenId) {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("main-layout").classList.add("hidden");
  document.getElementById(screenId).classList.remove("hidden");
}

// 토스트 메시지 함수
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const iconName = type === "success" ? "check-circle" : "alert-circle";
  toast.innerHTML = `
    <i data-lucide="${iconName}" style="width:16px; height:16px;"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  lucide.createIcons();
  
  // 3초 후 제거
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// 프로필 데이터 갱신
function updateMyProfileDisplay() {
  if (state.currentUser) {
    document.getElementById("my-email-display").textContent = state.currentUser.email;
    document.getElementById("my-temp-display").textContent = state.currentUser.temp.toFixed(1);
  }
}

// ==========================================================================
// [1] 재학생 인증 가상화 플로우 (Auth Flow)
// ==========================================================================
function initAuthFlow() {
  const sendBtn = document.getElementById("send-code-btn");
  const verifyBtn = document.getElementById("verify-code-btn");
  const backBtn = document.getElementById("back-to-email-btn");
  const emailInput = document.getElementById("email-input");
  const codeInput = document.getElementById("code-input");
  
  // 입력 리셋
  emailInput.value = "";
  codeInput.value = "";
  document.getElementById("email-step").classList.remove("hidden");
  document.getElementById("code-step").classList.add("hidden");
  
  // 인증번호 전송 클릭
  sendBtn.onclick = () => {
    const portalId = emailInput.value.trim();
    if (!portalId) {
      showToast("이메일 아이디를 입력하세요.", "error");
      return;
    }
    
    // 이메일 형식 검증 (알파벳, 숫자 구성 여부)
    if (!/^[a-zA-Z0-9_.-]+$/.test(portalId)) {
      showToast("올바르지 않은 이메일 형식입니다.", "error");
      return;
    }
    
    // 이메일 전송 가상화 애니메이션 & 알림
    sendBtn.disabled = true;
    sendBtn.textContent = "전송 중...";
    
    setTimeout(() => {
      document.getElementById("email-step").classList.add("hidden");
      document.getElementById("code-step").classList.remove("hidden");
      
      // 모의 인증번호 알림
      showToast("인증코드가 발송되었습니다. 인증번호는 [1905] 입니다.", "success");
      
      // 타이머 작동
      startAuthTimer();
      sendBtn.disabled = false;
      sendBtn.textContent = "인증번호 전송";
    }, 1000);
  };
  
  // 인증 완료 클릭
  verifyBtn.onclick = () => {
    const code = codeInput.value.trim();
    if (code === "1905") {
      clearInterval(state.authTimer);
      const emailAddress = `${emailInput.value.trim()}@korea.ac.kr`;
      
      state.currentUser = {
        email: emailAddress,
        temp: 36.5
      };
      
      saveToLocalStorage();
      showToast("고려대학교 재학생 인증 완료! 환영합니다.", "success");
      
      // 메인 화면으로 이동
      showScreen("main-layout");
      updateMyProfileDisplay();
      switchTab("home");
    } else {
      showToast("인증코드가 일치하지 않습니다. 다시 입력해 주세요 (코드: 1905)", "error");
    }
  };
  
  // 이전으로 클릭
  backBtn.onclick = () => {
    clearInterval(state.authTimer);
    document.getElementById("code-step").classList.add("hidden");
    document.getElementById("email-step").classList.remove("hidden");
    codeInput.value = "";
  };
}

function startAuthTimer() {
  clearInterval(state.authTimer);
  state.authTimerSeconds = 180;
  const timerText = document.getElementById("timer-text");
  
  state.authTimer = setInterval(() => {
    state.authTimerSeconds--;
    if (state.authTimerSeconds <= 0) {
      clearInterval(state.authTimer);
      timerText.textContent = "인증 제한시간 만료. 인증번호를 재발송하세요.";
      timerText.style.color = "var(--status-c)";
      document.getElementById("verify-code-btn").disabled = true;
    } else {
      const minutes = Math.floor(state.authTimerSeconds / 60);
      const seconds = state.authTimerSeconds % 60;
      timerText.textContent = `인증번호가 발송되었습니다. (제한시간 ${minutes}:${seconds.toString().padStart(2, '0')})`;
      timerText.style.color = "var(--status-s)";
      document.getElementById("verify-code-btn").disabled = false;
    }
  }, 1000);
}


// ==========================================================================
// [2] 탭 변경 및 전역 내비게이션 (Tabs Navigation)
// ==========================================================================
function switchTab(tabId) {
  state.activeTab = tabId;
  
  // 하단 바텀 탭 및 상단 헤더 탭 활성화 상태 변경
  document.querySelectorAll(".bottom-nav .nav-item, .header-nav .nav-btn").forEach(btn => {
    if (btn.getAttribute("data-tab") === tabId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // 탭 컨텐츠 영역 토글
  document.querySelectorAll(".tab-content").forEach(content => {
    if (content.id === `tab-${tabId}`) {
      content.classList.remove("hidden");
    } else {
      content.classList.add("hidden");
    }
  });

  // 모바일 채팅창 레이아웃 초기화
  const wrapper = document.querySelector(".chat-layout-wrapper");
  if (wrapper) wrapper.classList.remove("chat-open");

  // 각 탭 활성화 시 초기 렌더링
  if (tabId === "home") {
    renderCollegeFilters();
    renderBooksList();
  } else if (tabId === "requests") {
    renderRequestsList();
  } else if (tabId === "map") {
    renderCampusMap();
  } else if (tabId === "chats") {
    renderChatRoomsList();
    renderActiveChatWindow();
    updateChatBadge();
  }
}

function updateChatBadge() {
  const badge = document.getElementById("chat-badge");
  const headerBadge = document.getElementById("header-chat-badge");
  
  // 읽지 않은 채팅이 있거나 가상 거래 조율방이 열려 있을 때 뱃지 표시
  const unreadCount = state.chats.filter(c => c.messages.length > 0 && c.messages[c.messages.length - 1].sender !== state.currentUser.email).length;
  
  // 모바일 바텀 탭 뱃지
  if (unreadCount > 0) {
    badge.textContent = unreadCount;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  // 데스크탑 헤더 탭 뱃지
  if (unreadCount > 0) {
    headerBadge.textContent = unreadCount;
    headerBadge.classList.remove("hidden");
  } else {
    headerBadge.classList.add("hidden");
  }
}


// ==========================================================================
// [3] [홈 탭] 도서 탐색, 필터링, 정렬 및 검색
// ==========================================================================

// 단과대 필터 생성
let selectedCollege = "";
let selectedDept = "";

function renderCollegeFilters() {
  const container = document.getElementById("college-filters");
  container.innerHTML = "";
  
  // '전체' 칩 추가
  const allChip = document.createElement("div");
  allChip.className = `filter-chip ${selectedCollege === "" ? "active" : ""}`;
  allChip.textContent = "전체";
  allChip.onclick = () => {
    selectedCollege = "";
    selectedDept = "";
    document.getElementById("dept-filter").disabled = true;
    document.getElementById("dept-filter").innerHTML = `<option value="">학과 선택 (전체)</option>`;
    renderCollegeFilters();
    renderBooksList();
  };
  container.appendChild(allChip);
  
  // 각 단과대별 칩 추가
  Object.keys(COLLEGES_DATA).forEach(collegeName => {
    const chip = document.createElement("div");
    chip.className = `filter-chip ${selectedCollege === collegeName ? "active" : ""}`;
    chip.textContent = collegeName;
    chip.onclick = () => {
      selectedCollege = collegeName;
      selectedDept = "";
      
      // 학과 셀렉트 박스 업데이트
      const deptFilterSelect = document.getElementById("dept-filter");
      deptFilterSelect.disabled = false;
      deptFilterSelect.innerHTML = `<option value="">학과 선택 (전체)</option>`;
      COLLEGES_DATA[collegeName].forEach(deptName => {
        deptFilterSelect.innerHTML += `<option value="${deptName}">${deptName}</option>`;
      });
      
      renderCollegeFilters();
      renderBooksList();
    };
    container.appendChild(chip);
  });
}

// 책 리스트 렌더링
function renderBooksList() {
  const grid = document.getElementById("books-grid");
  const countBadge = document.getElementById("books-count");
  const noResults = document.getElementById("no-results");
  
  grid.innerHTML = "";
  
  // 상태 변수 로드
  const searchQuery = document.getElementById("search-input").value.trim().toLowerCase();
  const selectedCondition = document.getElementById("condition-filter").value;
  const sortOption = document.getElementById("sort-select").value;
  
  // 1. 필터링 필터
  let filteredBooks = state.books.filter(book => {
    // 단과대 필터
    if (selectedCollege && book.college !== selectedCollege) return false;
    // 학과 필터
    if (selectedDept && book.dept !== selectedDept) return false;
    // 책 상태 필터
    if (selectedCondition && book.condition !== selectedCondition) return false;
    
    // 검색어 필터 (제목, 저자, 출판사, 과목명, 교수명, 또는 ISBN 13자리 검색 매칭)
    if (searchQuery) {
      const matchTitle = book.title.toLowerCase().includes(searchQuery);
      const matchAuthor = book.author.toLowerCase().includes(searchQuery);
      const matchPub = book.publisher.toLowerCase().includes(searchQuery);
      const matchCourse = book.course && book.course.toLowerCase().includes(searchQuery);
      const matchProf = book.professor && book.professor.toLowerCase().includes(searchQuery);
      const matchIsbn = book.isbn.includes(searchQuery);
      
      if (!matchTitle && !matchAuthor && !matchPub && !matchCourse && !matchProf && !matchIsbn) {
        return false;
      }
    }
    
    return true;
  });
  
  // 2. 정렬 작업
  if (sortOption === "price-low") {
    filteredBooks.sort((a, b) => a.priceSelling - b.priceSelling);
  } else if (sortOption === "price-high") {
    filteredBooks.sort((a, b) => b.priceSelling - a.priceSelling);
  } else if (sortOption === "discount") {
    filteredBooks.sort((a, b) => {
      const discA = ((a.priceOriginal - a.priceSelling) / a.priceOriginal);
      const discB = ((b.priceOriginal - b.priceSelling) / b.priceOriginal);
      return discB - discA;
    });
  } else {
    // latest
    filteredBooks.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  
  // 개수 배지 업데이트
  countBadge.textContent = filteredBooks.length;
  
  if (filteredBooks.length === 0) {
    noResults.classList.remove("hidden");
    grid.classList.add("hidden");
    return;
  } else {
    noResults.classList.add("hidden");
    grid.classList.remove("hidden");
  }
  
  // 카드 목록 렌더링
  filteredBooks.forEach(book => {
    // 할인율 계산
    const discountRate = Math.round(((book.priceOriginal - book.priceSelling) / book.priceOriginal) * 100);
    const isWished = state.wishlist.includes(book.id);
    
    const card = document.createElement("div");
    card.className = "book-card";
    
    // 거래완료 처리된 도서 오버레이
    const completedOverlay = book.status === "completed" 
      ? `<div style="position:absolute; top:0; left:0; right:0; bottom:0; background:rgba(255,255,255,0.7); display:flex; justify-content:center; align-items:center; z-index:20; font-size:16px; font-weight:800; color:var(--text-muted); backdrop-filter:blur(1px);">거래 완료</div>`
      : "";
      
    card.innerHTML = `
      ${completedOverlay}
      <div class="book-cover-container">
        <span class="condition-badge condition-${book.condition}">${book.condition}등급</span>
        ${discountRate > 0 && book.status !== "completed" ? `<span class="discount-badge">${discountRate}% OFF</span>` : ""}
        <div class="book-cover-mock" style="background: ${getCoverColor(book.id)};">
          <span class="title">${book.title}</span>
          <span class="author">${book.author.split(',')[0]}</span>
        </div>
      </div>
      
      <div class="book-info-container">
        <span class="book-tag">${book.dept}</span>
        <h4 class="book-title" title="${book.title}">${book.title}</h4>
        <p class="book-course">${book.course ? `${book.course} | ` : ""}${book.professor || ""}</p>
        <div class="price-row">
          <span class="selling-price">${book.priceSelling.toLocaleString()}원</span>
          <span class="original-price">${book.priceOriginal.toLocaleString()}원</span>
        </div>
        
        <div class="book-footer">
          <span class="spot-tag">
            <i data-lucide="map-pin"></i>
            <span>${book.spots[0] || "캠퍼스"}</span>
          </span>
          <button class="wish-btn ${isWished ? "active" : ""}" data-id="${book.id}">
            <i data-lucide="heart" style="${isWished ? 'fill:var(--primary-color)' : ''}"></i>
          </button>
        </div>
      </div>
    `;
    
    // 카드 자체 클릭 시 상세 보기 열기
    card.querySelector(".book-cover-container").onclick = (e) => {
      e.stopPropagation();
      openBookDetail(book.id);
    };
    card.querySelector(".book-info-container").onclick = (e) => {
      if (e.target.closest(".wish-btn")) return;
      openBookDetail(book.id);
    };
    
    // 찜하기 버튼 동작
    const wishBtn = card.querySelector(".wish-btn");
    wishBtn.onclick = (e) => {
      e.stopPropagation();
      toggleWishlist(book.id);
    };
    
    grid.appendChild(card);
  });
  
  lucide.createIcons();
}

// 찜하기 토글 함수
function toggleWishlist(bookId) {
  const index = state.wishlist.indexOf(bookId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast("찜 목록에서 제거되었습니다.", "success");
  } else {
    state.wishlist.push(bookId);
    showToast("찜 목록에 추가되었습니다.", "success");
  }
  saveToLocalStorage();
  renderBooksList();
}

// 북 표지 그래디언트 색상 구하기 (모킹용)
function getCoverColor(id) {
  const colors = [
    "linear-gradient(135deg, #8A1D36 0%, #4a0916 100%)",
    "linear-gradient(135deg, #1e3a8a 0%, #1e1b4b 100%)",
    "linear-gradient(135deg, #065f46 0%, #022c22 100%)",
    "linear-gradient(135deg, #b45309 0%, #78350f 100%)",
    "linear-gradient(135deg, #374151 0%, #111827 100%)"
  ];
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
}


// ==========================================================================
// [4] [상세 보기 모달] (BookDetail Modal)
// ==========================================================================
function openBookDetail(bookId) {
  const book = state.books.find(b => b.id === bookId);
  if (!book) return;
  
  state.selectedBook = book;
  const modal = document.getElementById("detail-modal");
  const body = document.getElementById("detail-modal-body");
  const footer = document.getElementById("detail-modal-footer");
  
  const conditionTexts = {
    "S": "최상 (새 책 수준, 하이라이트/밑줄 전혀 없음)",
    "A": "상 (가벼운 연필 필기나 모서리 약간 까짐)",
    "B": "중 (형광펜 및 볼펜 필기 있음, 사용 흔적 있음)",
    "C": "하 (낙서나 손상 다소 있음, 페이지 훼손 있음)"
  };
  
  const discountRate = Math.round(((book.priceOriginal - book.priceSelling) / book.priceOriginal) * 100);
  
  body.innerHTML = `
    <div class="detail-book-section">
      <div class="detail-book-cover" style="background: ${getCoverColor(book.id)}; color:white;">
        <div class="book-cover-mock" style="width:76px; height:105px;">
          <span style="font-size:9px; font-weight:700;">${book.title}</span>
          <span style="font-size:7px; opacity:0.8; text-align:right;">${book.author.split(',')[0]}</span>
        </div>
      </div>
      
      <div class="detail-book-info">
        <span class="book-tag">${book.college} / ${book.dept}</span>
        <h3 class="detail-title">${book.title}</h3>
        <p class="detail-meta">저자: ${book.author} | 출판사: ${book.publisher}</p>
        <p class="detail-meta">ISBN: ${book.isbn} ${book.pubYear ? `| 발행: ${book.pubYear}` : ""}</p>
        
        <div class="detail-price-box">
          <span class="detail-original-price">정가: ${book.priceOriginal.toLocaleString()}원</span>
          <span class="detail-selling-price">
            ${book.priceSelling.toLocaleString()}원
            ${discountRate > 0 ? `<span class="detail-discount">${discountRate}% 할인</span>` : ""}
          </span>
        </div>
      </div>
    </div>
    
    <div class="detail-status-box">
      <div class="status-badge-row">
        <strong>책 상태 정보</strong>
        <span class="badge condition-${book.condition}">${book.condition} 등급</span>
      </div>
      <p class="status-desc">${conditionTexts[book.condition]}</p>
    </div>
    
    ${book.course ? `
      <div class="detail-course-box">
        <span class="detail-course-title">매칭 강의 정보</span>
        <div class="detail-course-info">
          <i data-lucide="award" style="width:18px; height:18px; color:var(--accent-color);"></i>
          <span>${book.course} ${book.professor ? `(${book.professor})` : ""}</span>
        </div>
      </div>
    ` : ""}
    
    <div class="detail-seller-box">
      <div class="seller-profile">
        <span class="seller-avatar">🐯</span>
        <div class="seller-details">
          <span class="seller-email">${book.seller}</span>
          <span class="seller-verified">✓ 고려대 재학생 인증 완료</span>
        </div>
      </div>
      <div class="seller-temperature">
        <span class="seller-temp-label">신뢰도</span>
        <span class="seller-temp-value">🐯 ${book.sellerTemp.toFixed(1)}°C</span>
      </div>
    </div>
    
    <div class="detail-description-box">
      <span class="detail-section-title">책 등록 상세 설명</span>
      <p>${book.description || "등록된 상세 정보가 없습니다."}</p>
    </div>
    
    <div class="detail-spots-box">
      <span class="detail-section-title">희망 대면거래 장소</span>
      <div class="spots-horizontal">
        ${book.spots.map(sName => `<span class="spot-pill"><i data-lucide="map-pin" style="width:14px; height:14px;"></i>${sName}</span>`).join('')}
      </div>
    </div>
  `;
  
  const isMyBook = book.seller === state.currentUser?.email;
  const isWished = state.wishlist.includes(book.id);
  
  if (book.status === "completed") {
    footer.innerHTML = `
      <button class="btn btn-secondary btn-full" disabled>판매 완료된 도서입니다</button>
    `;
  } else if (isMyBook) {
    footer.innerHTML = `
      <button class="btn btn-secondary btn-full" disabled>본인이 올린 판매 도서입니다</button>
    `;
  } else {
    footer.innerHTML = `
      <button id="detail-wish-btn" class="btn btn-secondary btn-icon" style="padding:12px 16px;">
        <i data-lucide="heart" style="width:20px; height:20px; ${isWished ? 'fill:var(--primary-color); stroke:var(--primary-color);' : ''}"></i>
      </button>
      <button id="start-chat-btn" class="btn btn-crimson btn-full">이 책 판매자와 1:1 채팅하기</button>
    `;
    
    document.getElementById("detail-wish-btn").onclick = () => {
      toggleWishlist(book.id);
      openBookDetail(book.id);
    };
    
    document.getElementById("start-chat-btn").onclick = () => {
      modal.classList.add("hidden");
      startChatWithSeller(book);
    };
  }
  
  modal.classList.remove("hidden");
  lucide.createIcons();
}


// ==========================================================================
// [5] [책 판매 등록 모달] (BookRegister Form)
// ==========================================================================
function openRegisterModal() {
  const modal = document.getElementById("register-modal");
  const form = document.getElementById("register-form");
  form.reset();
  
  const collegeSelect = document.getElementById("reg-college");
  collegeSelect.innerHTML = `<option value="">선택하세요</option>`;
  Object.keys(COLLEGES_DATA).forEach(cName => {
    collegeSelect.innerHTML += `<option value="${cName}">${cName}</option>`;
  });
  
  const deptSelect = document.getElementById("reg-dept");
  deptSelect.disabled = true;
  deptSelect.innerHTML = `<option value="">단과대를 먼저 선택하세요</option>`;
  
  const spotsContainer = document.getElementById("reg-spots");
  spotsContainer.innerHTML = "";
  CAMPUS_SPOTS.forEach(spot => {
    spotsContainer.innerHTML += `
      <label class="checkbox-item">
        <input type="checkbox" name="reg-spot-item" value="${spot.name}">
        <span>${spot.name}</span>
      </label>
    `;
  });

  collegeSelect.onchange = () => {
    const val = collegeSelect.value;
    if (!val) {
      deptSelect.disabled = true;
      deptSelect.innerHTML = `<option value="">단과대를 먼저 선택하세요</option>`;
    } else {
      deptSelect.disabled = false;
      deptSelect.innerHTML = `<option value="">학과 선택</option>`;
      COLLEGES_DATA[val].forEach(dName => {
        deptSelect.innerHTML += `<option value="${dName}">${dName}</option>`;
      });
    }
  };

  modal.classList.remove("hidden");
}

function handleRegisterSubmit() {
  const title = document.getElementById("reg-title").value.trim();
  const isbn = document.getElementById("reg-isbn").value.trim();
  const author = document.getElementById("reg-author").value.trim();
  const publisher = document.getElementById("reg-publisher").value.trim();
  const pubYear = document.getElementById("reg-pub-year").value.trim();
  const college = document.getElementById("reg-college").value;
  const dept = document.getElementById("reg-dept").value;
  const course = document.getElementById("reg-course").value.trim();
  const professor = document.getElementById("reg-professor").value.trim();
  const priceOriginal = parseInt(document.getElementById("reg-price-original").value);
  const priceSelling = parseInt(document.getElementById("reg-price-selling").value);
  const condition = document.getElementById("reg-condition").value;
  const description = document.getElementById("reg-description").value.trim();
  
  const checkboxes = document.querySelectorAll('input[name="reg-spot-item"]:checked');
  const spots = Array.from(checkboxes).map(cb => cb.value);

  if (!title || !isbn || !author || !publisher || !college || !dept || isNaN(priceOriginal) || isNaN(priceSelling) || !condition) {
    showToast("필수값(*)을 모두 올바르게 입력해 주세요.", "error");
    return;
  }
  
  if (isbn.length !== 13 || isNaN(Number(isbn))) {
    showToast("ISBN은 13자리 숫자여야 합니다.", "error");
    return;
  }
  
  if (spots.length === 0) {
    showToast("희망 거래 장소를 최소 1곳 이상 선택해 주세요.", "error");
    return;
  }

  const newBook = {
    id: `book-${Date.now()}`,
    title,
    isbn,
    author,
    publisher,
    pubYear,
    college,
    dept,
    course,
    professor,
    priceOriginal,
    priceSelling,
    condition,
    spots,
    description,
    seller: state.currentUser.email,
    sellerTemp: state.currentUser.temp,
    sellerReviews: [],
    status: "available",
    date: new Date().toISOString().split('T')[0],
    wished: false
  };

  state.books.unshift(newBook);
  saveToLocalStorage();
  
  showToast("판매 도서가 성공적으로 등록되었습니다!", "success");
  document.getElementById("register-modal").classList.add("hidden");
  
  switchTab("home");
}


// ==========================================================================
// [6] [구해요 탭] 도서 구매 요청 기능 (RequestBoard)
// ==========================================================================
function renderRequestsList() {
  const container = document.getElementById("requests-list");
  container.innerHTML = "";
  
  if (state.requests.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="padding: 40px 0;">
        <i data-lucide="help-circle"></i>
        <p>아직 등록된 구매 요청이 없습니다.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }
  
  state.requests.forEach(req => {
    const card = document.createElement("div");
    card.className = "request-card";
    
    const deleteBtn = req.user === state.currentUser?.email
      ? `<button class="btn-delete" style="background:none; border:none; color:var(--status-c); cursor:pointer; font-size:11px; font-weight:700;"><i data-lucide="trash" style="width:14px; height:14px; vertical-align:middle;"></i> 삭제</button>`
      : "";
      
    card.innerHTML = `
      <div class="request-header">
        <h4 class="request-title">${req.title}</h4>
        <span class="request-price-tag">${req.priceRange}</span>
      </div>
      <div class="request-meta">
        <span>저자: ${req.author || "미지정"}</span>
        <span>학과: ${req.dept || "전체"}</span>
        <span>교수: ${req.professor || "미지정"}</span>
      </div>
      <p class="request-notes">${req.notes || "특이사항 없음"}</p>
      <div class="request-footer">
        <span class="request-user">🙋‍♂️ ${req.user.split('@')[0]} (등록일: ${req.date})</span>
        <div class="req-actions" style="display:flex; gap:10px; align-items:center;">
          ${deleteBtn}
          ${req.user !== state.currentUser?.email ? `<button class="btn btn-secondary btn-sm req-chat-btn" data-id="${req.id}">내가 판매하기</button>` : ""}
        </div>
      </div>
    `;
    
    const delBtnEl = card.querySelector(".btn-delete");
    if (delBtnEl) {
      delBtnEl.onclick = () => {
        if (confirm("구매 요청 글을 삭제하시겠습니까?")) {
          state.requests = state.requests.filter(r => r.id !== req.id);
          saveToLocalStorage();
          showToast("구매 요청 글이 삭제되었습니다.", "success");
          renderRequestsList();
        }
      };
    }
    
    const chatBtn = card.querySelector(".req-chat-btn");
    if (chatBtn) {
      chatBtn.onclick = () => {
        startChatForRequest(req);
      };
    }

    container.appendChild(card);
  });
  
  lucide.createIcons();
}

function handleRequestSubmit() {
  const title = document.getElementById("req-title").value.trim();
  const author = document.getElementById("req-author").value.trim();
  const professor = document.getElementById("req-professor").value.trim();
  const priceRange = document.getElementById("req-price").value.trim();
  const dept = document.getElementById("req-dept").value.trim();
  const notes = document.getElementById("req-notes").value.trim();

  if (!title || !priceRange) {
    showToast("필수값(*) 도서명과 희망가격을 입력하세요.", "error");
    return;
  }

  const newRequest = {
    id: `req-${Date.now()}`,
    title,
    author,
    professor,
    priceRange,
    dept,
    notes,
    user: state.currentUser.email,
    date: new Date().toISOString().split('T')[0]
  };

  state.requests.unshift(newRequest);
  saveToLocalStorage();
  
  showToast("구해요 구매 요청 글이 등록되었습니다!", "success");
  document.getElementById("request-modal").classList.add("hidden");
  renderRequestsList();
}


// ==========================================================================
// [7] [거래 맵 탭] 고대 거래 안심 구역 지도 (CampusMap)
// ==========================================================================
function renderCampusMap() {
  const mapContainer = document.getElementById("campus-svg-map");
  const listContainer = document.getElementById("spots-list");
  
  mapContainer.innerHTML = "";
  listContainer.innerHTML = "";
  
  CAMPUS_SPOTS.forEach(spot => {
    const pin = document.createElement("div");
    pin.className = `map-spot-marker ${state.selectedSpotId === spot.id ? "active" : ""}`;
    pin.style.left = `${spot.x}%`;
    pin.style.top = `${spot.y}%`;
    pin.setAttribute("data-id", spot.id);
    
    pin.innerHTML = `
      <div class="marker-pin"></div>
      <div class="marker-label">${spot.name}</div>
    `;
    
    pin.onclick = () => {
      selectCampusSpot(spot.id);
    };
    
    mapContainer.appendChild(pin);
    
    const item = document.createElement("div");
    item.className = `spot-item ${state.selectedSpotId === spot.id ? "active" : ""}`;
    item.setAttribute("data-id", spot.id);
    item.innerHTML = `
      <div class="spot-item-header">
        <span class="spot-item-name">${spot.name}</span>
        <span class="spot-item-tag">${spot.tag}</span>
      </div>
      <p class="spot-item-desc">${spot.desc}</p>
    `;
    
    item.onclick = () => {
      selectCampusSpot(spot.id);
    };
    
    listContainer.appendChild(item);
  });
}

function selectCampusSpot(spotId) {
  state.selectedSpotId = spotId;
  
  document.querySelectorAll(".map-spot-marker").forEach(pin => {
    if (pin.getAttribute("data-id") === spotId) pin.classList.add("active");
    else pin.classList.remove("active");
  });
  
  document.querySelectorAll(".spot-item").forEach(item => {
    if (item.getAttribute("data-id") === spotId) item.classList.add("active");
    else item.classList.remove("active");
    
    if (item.getAttribute("data-id") === spotId) {
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}


// ==========================================================================
// [8] [채팅 탭] 1:1 대화방 & 모킹 봇 (ChatRoom / ChatBot)
// ==========================================================================

function startChatWithSeller(book) {
  const sellerEmail = book.seller;
  let room = state.chats.find(c => c.bookId === book.id && c.buyer === state.currentUser.email);
  
  if (!room) {
    room = {
      id: `chat-${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      bookPrice: book.priceSelling,
      partner: sellerEmail,
      partnerTemp: book.sellerTemp,
      buyer: state.currentUser.email,
      status: "negotiating",
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: "system",
          text: `안전 거래를 위해 호북 채팅방이 연결되었습니다. 선배님과 직거래 약속을 잡아보세요.`,
          time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };
    state.chats.push(room);
    saveToLocalStorage();
  }
  
  state.activeChatRoomId = room.id;
  switchTab("chats");
  
  const wrapper = document.querySelector(".chat-layout-wrapper");
  if (wrapper) wrapper.classList.add("chat-open");
}

function startChatForRequest(req) {
  const buyerEmail = req.user;
  let room = state.chats.find(c => c.requestId === req.id && c.seller === state.currentUser.email);
  
  if (!room) {
    room = {
      id: `chat-${Date.now()}`,
      requestId: req.id,
      bookTitle: `[구매요청] ${req.title}`,
      bookPrice: req.priceRange.includes("원") ? parseInt(req.priceRange.replace(/[^0-9]/g, '')) || 10000 : 15000,
      partner: buyerEmail,
      partnerTemp: 36.5,
      buyer: buyerEmail,
      seller: state.currentUser.email,
      status: "negotiating",
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: "system",
          text: `구해요 요청글을 보고 채팅이 개설되었습니다. 후배님과 조율하여 책을 넘겨주세요.`,
          time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };
    state.chats.push(room);
    saveToLocalStorage();
  }
  
  state.activeChatRoomId = room.id;
  switchTab("chats");
  
  const wrapper = document.querySelector(".chat-layout-wrapper");
  if (wrapper) wrapper.classList.add("chat-open");
}

function renderChatRoomsList() {
  const container = document.getElementById("chat-rooms-list");
  container.innerHTML = "";
  
  const myRooms = state.chats.filter(c => c.buyer === state.currentUser.email || c.seller === state.currentUser.email);
  
  if (myRooms.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="padding: 40px 0;">
        <i data-lucide="message-square"></i>
        <p>열려 있는 거래 채팅방이 없습니다.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }
  
  myRooms.forEach(room => {
    const lastMsg = room.messages[room.messages.length - 1];
    const lastMsgText = lastMsg ? lastMsg.text : "";
    const lastMsgTime = lastMsg ? lastMsg.time : "";
    const partnerEmail = room.partner;
    
    const roomEl = document.createElement("div");
    roomEl.className = `chat-room-item ${state.activeChatRoomId === room.id ? "active" : ""}`;
    roomEl.innerHTML = `
      <div class="room-avatar">🐯</div>
      <div class="room-info">
        <div class="room-top">
          <span class="room-partner">${partnerEmail.split('@')[0]}</span>
          <span class="room-time">${lastMsgTime}</span>
        </div>
        <p class="room-last-msg">${lastMsgText}</p>
        <span class="room-book-title">${room.bookTitle}</span>
      </div>
    `;
    
    roomEl.onclick = () => {
      state.activeChatRoomId = room.id;
      renderChatRoomsList();
      renderActiveChatWindow();
      
      const wrapper = document.querySelector(".chat-layout-wrapper");
      if (wrapper) wrapper.classList.add("chat-open");
    };
    
    container.appendChild(roomEl);
  });
  
  lucide.createIcons();
}

function renderActiveChatWindow() {
  const placeholder = document.getElementById("chat-placeholder");
  const content = document.getElementById("chat-window-content");
  
  if (!state.activeChatRoomId) {
    placeholder.classList.remove("hidden");
    content.classList.add("hidden");
    return;
  }
  
  placeholder.classList.add("hidden");
  content.classList.remove("hidden");
  
  const room = state.chats.find(c => c.id === state.activeChatRoomId);
  if (!room) return;
  
  document.getElementById("chat-partner-email").textContent = room.partner;
  document.getElementById("chat-partner-temp").textContent = room.partnerTemp.toFixed(1);
  
  const compBtn = document.getElementById("chat-complete-btn");
  const revBtn = document.getElementById("chat-review-btn");
  
  if (room.status === "negotiating") {
    compBtn.classList.remove("hidden");
    revBtn.classList.add("hidden");
  } else if (room.status === "completed") {
    compBtn.classList.add("hidden");
    revBtn.classList.remove("hidden");
  } else {
    compBtn.classList.add("hidden");
    revBtn.classList.add("hidden");
  }
  
  const summaryBox = document.getElementById("chat-book-summary");
  const isCompletedText = room.status !== "negotiating" ? '<span class="chat-book-status completed">거래종료</span>' : '<span class="chat-book-status">거래중</span>';
  
  summaryBox.innerHTML = `
    <div class="chat-book-cover" style="background: ${getCoverColor(room.bookId || room.id)}">책</div>
    <div class="chat-book-details">
      <h5 class="chat-book-title">${room.bookTitle}</h5>
      <span class="chat-book-price">${room.bookPrice.toLocaleString()}원</span>
    </div>
    ${isCompletedText}
  `;
  
  const msgContainer = document.getElementById("chat-messages");
  msgContainer.innerHTML = "";
  
  room.messages.forEach(msg => {
    if (msg.sender === "system") {
      const sysMsg = document.createElement("div");
      sysMsg.style.cssText = "align-self:center; font-size:11px; background:#eef2f5; color:var(--text-secondary); padding:4px 10px; border-radius:12px; margin:8px 0; text-align:center; max-width:85%;";
      sysMsg.textContent = msg.text;
      msgContainer.appendChild(sysMsg);
    } else {
      const isMe = msg.sender === state.currentUser.email;
      const msgWrapper = document.createElement("div");
      msgWrapper.className = `msg-wrapper ${isMe ? "sent" : "received"}`;
      
      msgWrapper.innerHTML = `
        <div class="msg-bubble">${msg.text}</div>
        <span class="msg-time">${msg.time}</span>
      `;
      msgContainer.appendChild(msgWrapper);
    }
  });
  
  msgContainer.scrollTop = msgContainer.scrollHeight;
  renderChatSuggestions(room);
}

function renderChatSuggestions(room) {
  const container = document.getElementById("chat-suggestions");
  container.innerHTML = "";
  
  if (room.status !== "negotiating") return;
  
  const templates = [
    { text: "책 상태 더 보여주실 수 있나요? 📖", type: "condition" },
    { text: "중앙광장에서 거래 가능해요! 📍", type: "place_main" },
    { text: "하나스퀘어 거래 괜찮으세요? 📍", type: "place_hana" },
    { text: "조금 깎아주실 수 있나요? 💸", type: "negotiate" },
    { text: "좋습니다, 약속시간 잡아요! 🤝", type: "confirm" }
  ];
  
  templates.forEach(t => {
    const btn = document.createElement("button");
    btn.className = "sugg-btn";
    btn.textContent = t.text;
    btn.onclick = () => {
      sendChatMessage(t.text, t.type);
    };
    container.appendChild(btn);
  });
}

function sendChatMessage(text, type = "normal") {
  if (!text.trim() || !state.activeChatRoomId) return;
  
  const room = state.chats.find(c => c.id === state.activeChatRoomId);
  if (!room) return;
  
  const nowStr = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
  
  const userMsg = {
    id: `msg-${Date.now()}`,
    sender: state.currentUser.email,
    text: text,
    time: nowStr
  };
  room.messages.push(userMsg);
  saveToLocalStorage();
  
  renderActiveChatWindow();
  renderChatRoomsList();
  
  setTimeout(() => {
    let replyText = "좋은 제안입니다! 상세 조율해서 캠퍼스 안에서 대면으로 만나요. 시간은 내일 오후 어떤가요?";
    
    if (type === "condition") {
      replyText = "책 상태는 본문에 올려둔 대로 몇 페이지 제외하곤 아주 깨끗합니다! 추가로 찢어지거나 필기가 심한 부분은 없어요.";
    } else if (type === "place_main") {
      replyText = "좋습니다! 중앙광장 지하 엘리베이터 앞이나 서점 입구 쪽에서 만나면 어떨까요? 평일 2시 이후면 언제든 괜찮아요.";
    } else if (type === "place_hana") {
      replyText = "하나스퀘어 좋죠. 지하 이마트24 편의점 앞 의자나 테이블 주변에서 만나면 좋겠어요. 수업이 주로 그 근처에 있습니다.";
    } else if (type === "negotiate") {
      const discountedPrice = Math.round(room.bookPrice * 0.9 / 100) * 100;
      replyText = `정가 생각하면 이미 많이 낮춰 올린 거긴 하지만, 쿨거래 해주시면 소소하게 깎아서 ${discountedPrice.toLocaleString()}원에 거래해 드릴게요!`;
      room.bookPrice = discountedPrice;
    } else if (type === "confirm") {
      replyText = "네! 그럼 내일 오후 3시에 제안해주신 장소에서 대면 직거래하겠습니다. 도착해서 채팅 드릴게요. 🐯";
    }

    const botMsg = {
      id: `msg-${Date.now() + 1}`,
      sender: room.partner,
      text: replyText,
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };
    
    room.messages.push(botMsg);
    saveToLocalStorage();
    
    renderActiveChatWindow();
    renderChatRoomsList();
    
    showToast(`${room.partner.split('@')[0]}님으로부터 새 메시지가 도착했습니다.`, "success");
    updateChatBadge();
  }, 1500);
}

function handleCompleteTrade() {
  if (!state.activeChatRoomId) return;
  const room = state.chats.find(c => c.id === state.activeChatRoomId);
  if (!room) return;
  
  if (confirm("대면 거래가 성사되었나요? 완료 시 도서는 '판매 완료'로 전환됩니다.")) {
    room.status = "completed";
    
    if (room.bookId) {
      const book = state.books.find(b => b.id === room.bookId);
      if (book) book.status = "completed";
    }
    
    room.messages.push({
      id: `msg-${Date.now()}`,
      sender: "system",
      text: "서로 대면하여 중고 전공서적 거래를 완료하였습니다. 아래 후기 작성 버튼을 통해 선배/후배님에게 매너 점수와 소감을 전달해 주세요.",
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    });
    
    saveToLocalStorage();
    showToast("거래 완료 처리되었습니다. 후기를 남겨주세요!", "success");
    
    renderActiveChatWindow();
    renderChatRoomsList();
  }
}


// ==========================================================================
// [9] [후기 작성 모달] (ReviewModal)
// ==========================================================================
let activeReviewRating = 0;
const activeReviewTags = new Set();

function openReviewModal() {
  const room = state.chats.find(c => c.id === state.activeChatRoomId);
  if (!room) return;
  
  document.getElementById("review-partner-name").textContent = room.partner;
  
  activeReviewRating = 0;
  activeReviewTags.clear();
  document.getElementById("review-text").value = "";
  
  document.querySelectorAll("#review-stars .star-btn").forEach(btn => {
    btn.classList.remove("active");
    btn.style.fill = "transparent";
  });
  
  document.querySelectorAll("#review-tags .tag-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  document.getElementById("review-modal").classList.remove("hidden");
}

function handleReviewSubmit() {
  const room = state.chats.find(c => c.id === state.activeChatRoomId);
  if (!room) return;

  if (activeReviewRating === 0) {
    showToast("별점 평가를 선택해 주세요.", "error");
    return;
  }

  const comment = document.getElementById("review-text").value.trim();
  const tags = Array.from(activeReviewTags);

  let partnerEmail = room.partner;
  let tempDelta = 0;
  if (activeReviewRating === 5) tempDelta = 0.5;
  else if (activeReviewRating === 4) tempDelta = 0.2;
  else if (activeReviewRating <= 2) tempDelta = -0.5;

  state.books.forEach(book => {
    if (book.seller === partnerEmail) {
      book.sellerTemp = Math.max(0, Math.min(99, book.sellerTemp + tempDelta));
      if (!book.sellerReviews) book.sellerReviews = [];
      book.sellerReviews.push({
        rating: activeReviewRating,
        tags: tags,
        comment: comment,
        date: new Date().toISOString().split('T')[0]
      });
    }
  });

  room.status = "reviewed";
  room.messages.push({
    id: `msg-${Date.now()}`,
    sender: "system",
    text: `거래 후기 작성이 완료되었습니다. (별점: ${activeReviewRating}점 / 키워드: ${tags.join(', ')})`,
    time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
  });

  saveToLocalStorage();
  
  showToast("따뜻한 거래 후기가 잘 전달되었습니다! 🐯", "success");
  document.getElementById("review-modal").classList.add("hidden");
  
  renderActiveChatWindow();
  renderChatRoomsList();
}


// ==========================================================================
// [10] 전역 이벤트 바인딩 및 라우팅 리스너
// ==========================================================================
function registerGlobalEventListeners() {
  
  // 하단 바텀 탭 및 상단 헤더 탭 클릭 이벤트 통합 처리
  document.querySelectorAll(".bottom-nav .nav-item, .header-nav .nav-btn").forEach(btn => {
    btn.onclick = () => {
      const tabId = btn.getAttribute("data-tab");
      switchTab(tabId);
    };
  });

  document.getElementById("nav-logo").onclick = () => {
    if (state.currentUser) {
      switchTab("home");
    }
  };

  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("search-clear-btn");
  
  searchInput.oninput = () => {
    if (searchInput.value.trim() !== "") {
      clearBtn.classList.remove("hidden");
    } else {
      clearBtn.classList.add("hidden");
    }
    renderBooksList();
  };
  
  clearBtn.onclick = () => {
    searchInput.value = "";
    clearBtn.classList.add("hidden");
    renderBooksList();
  };

  document.getElementById("dept-filter").onchange = (e) => {
    selectedDept = e.target.value;
    renderBooksList();
  };
  
  document.getElementById("condition-filter").onchange = () => {
    renderBooksList();
  };
  
  document.getElementById("sort-select").onchange = () => {
    renderBooksList();
  };

  document.getElementById("sell-btn").onclick = openRegisterModal;
  document.getElementById("register-close-btn").onclick = () => {
    document.getElementById("register-modal").classList.add("hidden");
  };
  
  document.getElementById("register-submit-btn").onclick = handleRegisterSubmit;

  document.getElementById("add-request-btn").onclick = () => {
    document.getElementById("request-modal").classList.remove("hidden");
  };
  document.getElementById("request-close-btn").onclick = () => {
    document.getElementById("request-modal").classList.add("hidden");
  };
  
  document.getElementById("request-shortcut-btn").onclick = () => {
    switchTab("requests");
    document.getElementById("request-modal").classList.remove("hidden");
  };
  
  document.getElementById("request-submit-btn").onclick = handleRequestSubmit;

  document.getElementById("detail-close-btn").onclick = () => {
    document.getElementById("detail-modal").classList.add("hidden");
  };

  document.getElementById("chat-complete-btn").onclick = handleCompleteTrade;
  document.getElementById("chat-review-btn").onclick = openReviewModal;
  
  const chatInput = document.getElementById("chat-input");
  const chatSendBtn = document.getElementById("chat-send-btn");
  
  chatSendBtn.onclick = () => {
    const text = chatInput.value.trim();
    if (text) {
      sendChatMessage(text);
      chatInput.value = "";
    }
  };
  
  chatInput.onkeydown = (e) => {
    if (e.key === "Enter") {
      const text = chatInput.value.trim();
      if (text) {
        sendChatMessage(text);
        chatInput.value = "";
      }
    }
  };

  const starBtns = document.querySelectorAll("#review-stars .star-btn");
  starBtns.forEach(btn => {
    btn.onclick = () => {
      const rating = parseInt(btn.getAttribute("data-rating"));
      activeReviewRating = rating;
      
      starBtns.forEach(sb => {
        const sr = parseInt(sb.getAttribute("data-rating"));
        if (sr <= rating) {
          sb.classList.add("active");
          sb.style.fill = "var(--accent-color)";
        } else {
          sb.classList.remove("active");
          sb.style.fill = "transparent";
        }
      });
    };
  });

  const tagBtns = document.querySelectorAll("#review-tags .tag-btn");
  tagBtns.forEach(btn => {
    btn.onclick = () => {
      const tagText = btn.getAttribute("data-tag");
      if (activeReviewTags.has(tagText)) {
        activeReviewTags.delete(tagText);
        btn.classList.remove("active");
      } else {
        activeReviewTags.add(tagText);
        btn.classList.add("active");
      }
    };
  });
  
  document.getElementById("review-close-btn").onclick = () => {
    document.getElementById("review-modal").classList.add("hidden");
  };
  
  document.getElementById("review-submit-btn").onclick = handleReviewSubmit;

  document.getElementById("user-profile-btn").onclick = () => {
    if (confirm("로그아웃 하시겠습니까?")) {
      clearInterval(state.authTimer);
      state.currentUser = null;
      saveToLocalStorage();
      showToast("로그아웃 되었습니다.", "success");
      showScreen("auth-screen");
      initAuthFlow();
    }
  };
}

window.onload = initApp;
