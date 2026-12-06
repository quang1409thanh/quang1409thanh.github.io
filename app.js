(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "nqt_theme",
    lang: "nqt_lang"
  };

  const CONTACT_INFO = {
    email: "thanhaxt342@gmail.com",
    phone: "(+84) 332258398",
    github: "https://github.com/quang1409thanh"
  };

  const REDUCED_MOTION_QUERY = window.matchMedia("(prefers-reduced-motion: reduce)");

  const I18N = {
    en: {
      meta: {
        homeTitle: "Nguyễn Quang Thành — Software Engineer (AI Agents & MLOps)",
        homeDesc: "Personal portfolio of Nguyễn Quang Thành (Thanh Nguyen Quang) — Software Engineer specializing in AI Agents, MLOps, C/C++ Unit Testing Automation, and Embedded Automotive IVI/CAN Testing at FPT Software.",
        notFoundTitle: "404 — Route Not Found | Nguyễn Quang Thành"
      },
      skipLink: "Skip to main content",
      nav: {
        roleBadge: "AI Agents & MLOps",
        ariaLabel: "Primary navigation",
        mobileAria: "Mobile navigation",
        about: "About",
        experience: "Experience",
        skills: "Skills",
        projects: "Projects",
        honors: "Honors",
        contact: "Contact",
        cmdAria: "Open Command Palette (Ctrl+K)",
        cmdShort: "Search",
        langAria: "Switch language to Vietnamese",
        themeAria: "Switch to light theme",
        themeAriaToLight: "Switch to light theme",
        themeAriaToDark: "Switch to dark theme",
        menuAria: "Open navigation menu",
        menuAriaOpen: "Open navigation menu",
        menuAriaClose: "Close navigation menu"
      },
      actions: {
        copyEmail: "Copy Email",
        copyPhone: "Copy Phone",
        printCv: "Print CV",
        openCmd: "Command Palette",
        visitGithub: "Open GitHub"
      },
      labels: {
        phoneShort: "phone"
      },
      toast: {
        emailCopied: "Copied email: thanhaxt342@gmail.com",
        phoneCopied: "Copied phone: (+84) 332258398",
        copyFailed: "Clipboard unavailable — please copy manually.",
        themeLight: "Switched to Light theme",
        themeDark: "Switched to Dark theme",
        langChanged: "Language set to English"
      },
      hero: {
        status: "FPT Software · Hanoi, Vietnam",
        avatarAlt: "Portrait of Nguyễn Quang Thành",
        aka: "Thanh Nguyen Quang",
        roleLine: "Software Engineer — AI Agents & MLOps",
        summary: "Architecting autonomous AI Agents for C/C++ Unit Testing and embedded automotive IVI/CAN validation, backed by production MLOps CI/CD infrastructure and formal test-generation research at SQALab, UET-VNU.",
        ctaProjects: "Explore Systems & Work",
        statGpa: "B.S. IT GPA · UET-VNU",
        statFpt: "AI Agents · IVI/CAN · MLOps",
        statResearch: "C/C++ UT Data Research"
      },
      console: {
        ariaLabel: "Interactive AI Agent Telemetry Console",
        tabsAria: "Agent Telemetry Scenarios",
        live: "SIMULATION · PLAYING",
        paused: "SIMULATION",
        pauseAria: "Pause telemetry simulation",
        playAria: "Play telemetry simulation",
        stepAria: "Step to next trace event",
        restartAria: "Restart telemetry simulation",
        reducedNotice: "Reduced motion is active — showing complete simulated trace.",
        tabs: {
          ut: "C/C++ UT Agent",
          ivi: "Automotive IVI / CAN",
          mlops: "MLOps CI/CD"
        },
        metrics: {
          target: "TARGET",
          protocol: "ENGINE",
          result: "MODEL STAGE"
        },
        caption: "Interactive model simulation · Press Play or Step to inspect workflow",
        idleCue: "Ready — press Play or Step to inspect all 5 workflow stages."
      },
      about: {
        kicker: "01 // ENGINEERING PROFILE",
        title: "Bridging Autonomous AI Agents, Embedded Validation & MLOps",
        subtitle: "From academic research in automatic C/C++ test data generation at UET-VNU's SQALab to shipping autonomous testing agents and CI/CD ML infrastructure at FPT Software.",
        pillars: {
          agentTag: "AUTONOMOUS TESTING AGENTS",
          agentTitle: "AI Agents for C/C++ & Embedded Systems",
          agentDesc: "Architecting AI Agent systems that automate C/C++ Unit Testing workflows—generating test cases, executing test suites, and verifying outcomes for low-level software validation.",
          iviTag: "AUTOMOTIVE IVI / CAN",
          iviTitle: "Hardware Target & CAN Bus",
          iviDesc: "End-to-end automated system validation across digital instrument clusters (Meter) and Head Units (HU), interfacing directly over the CAN protocol.",
          mlopsTag: "MLOPS INFRASTRUCTURE",
          mlopsTitle: "Model Deployment & CI/CD",
          mlopsDesc: "Designing reproducible MLOps pipelines for training, deploying, and monitoring ML models directly inside automated automotive testing workflows.",
          researchTag: "SQALAB · UET-VNU",
          researchTitle: "Research Foundation & Academic Rigor",
          researchDesc: "Graduated with a 3.8 / 4.0 GPA in Information Technology from UET-VNU while researching automatic test data generation and co-developing Java-based C/C++ test tooling with FPT Software."
        }
      },
      experience: {
        kicker: "02 // CAREER & EDUCATION",
        title: "Experience & Academic Trajectory",
        filterAria: "Filter experience by organization",
        filters: {
          all: "All (4)",
          fpt: "FPT Software (3)",
          research: "Research (1)"
        },
        items: {
          ut: {
            role: "Software Engineer — AI Agent for C/C++ Unit Testing",
            date: "Nov 2026 – Present",
            b1: "Architected and developed an AI Agent system to automate the Unit Testing (UT) workflow for C/C++ codebases.",
            b2: "Automated test case generation, execution, and result verification to improve reliability and efficiency in low-level C/C++ software validation."
          },
          ivi: {
            role: "Software Engineer — AI Agent for Automotive IVI System Testing",
            date: "Jan 2026 – Oct 2026",
            b1: "Designed and developed an autonomous AI Agent system for automated system test case execution on embedded automotive In-Vehicle Infotainment (IVI) platforms.",
            b2: "Integrated end-to-end automated testing across hardware target devices, including digital instrument clusters (Meter) and Head Units (HU), interfacing over the CAN protocol."
          },
          mlops: {
            role: "Software Engineer, MLOps",
            date: "Dec 2024 – Dec 2025",
            b1: "Developed an automated testing tool for embedded automotive software projects.",
            b2: "Designed and deployed AI infrastructure for integrating machine learning models into automated testing tools.",
            b3: "Implemented MLOps pipelines to manage model training, deployment, and monitoring in the CI/CD workflow."
          },
          sqalab: {
            org: "SQALab (Software Quality Assurance Laboratory), UET-VNU · Hanoi, Vietnam",
            role: "Undergraduate Researcher",
            date: "Feb 2023 – Dec 2024",
            b1: "Researched automatic test data generation algorithms for unit testing.",
            b2: "Participated in the development of automated testing tools for C/C++ source code (cooperation project with FPT Software), implemented in Java."
          }
        }
      },
      education: {
        ariaLabel: "Education",
        kicker: "EDUCATION",
        date: "Sep 2021 – Dec 2024",
        degree: "B.S. in Information Technology",
        institution: "UET-VNU (University of Engineering and Technology — Vietnam National University)",
        location: "Hanoi, Vietnam",
        gpaLabel: "Cumulative GPA",
        focusTitle: "Key Academic Focus",
        f1: "Software Quality Assurance & Automated Test Generation (SQALab)",
        f2: "Object-Oriented Analysis & Design (OOAD), Cloud & Distributed Web Systems",
        f3: "Full-term Excellence Scholarship 2024 & Student Research Award"
      },
      skills: {
        kicker: "03 // TECHNICAL MATRIX",
        title: "Skills & Engineering Stack",
        statusAll: "Showing all 7 domains",
        statusFiltered: "Showing {count} of 7 domains",
        filterAria: "Filter skills by category",
        englishLevel: "English (B1)",
        filters: {
          all: "All",
          ai: "AI & MLOps",
          embedded: "Embedded & Testing",
          programming: "Programming",
          devops: "DevOps & Backend",
          frameworks: "Frameworks & Languages"
        },
        groups: {
          ai: { cat: "AI & MLOps" },
          embedded: { cat: "Embedded & Testing" },
          programming: { cat: "Programming" },
          devops: { cat: "DevOps & VCS" },
          backend: { cat: "Back-end & DBMS" },
          frameworks: { cat: "Frameworks" },
          os: { cat: "OS & Languages" }
        }
      },
      featured: {
        kicker: "04 // FEATURED PRODUCTION & RESEARCH SYSTEMS",
        title: "Core AI Agent & MLOps Architecture Work",
        subtitle: "Production systems engineered at FPT Software and research tooling built with SQALab (UET-VNU). Source code is proprietary where noted; verified public repositories follow below.",
        proprietary: "Proprietary · No Public Repo",
        flow: {
          input: "INPUT",
          agent: "AGENT WORKFLOW",
          pipeline: "PIPELINE",
          targets: "TARGETS",
          output: "OUTCOME"
        },
        items: {
          ut: {
            badge: "FPT Software · Nov 2026 – Present",
            title: "AI Agent for C/C++ Unit Testing (UT)",
            desc: "Architected and developed an AI Agent system automating the end-to-end Unit Testing workflow for low-level C/C++ codebases.",
            input: "C/C++ source units & interfaces",
            agent: "Test generation → execution → result verification",
            output: "Repeatable low-level C/C++ UT validation"
          },
          ivi: {
            badge: "FPT Software · Jan 2026 – Oct 2026",
            title: "Autonomous IVI / CAN System Test Agent",
            desc: "Designed an autonomous AI Agent executing system test cases on embedded automotive In-Vehicle Infotainment (IVI) hardware targets.",
            input: "Automotive IVI system test specifications",
            agent: "Autonomous execution over CAN protocol",
            output: "Digital clusters (Meter) & Head Units (HU)"
          },
          mlops: {
            badge: "FPT & SQALab · Feb 2023 – Dec 2025",
            title: "Automotive MLOps & Test Automation Tooling",
            desc: "Built MLOps CI/CD infrastructure integrating ML models into automotive testing tools, rooted in Java C/C++ test-generation research at SQALab.",
            input: "Embedded test projects & C/C++ ASTs",
            agent: "Model training → CI/CD deployment → monitoring",
            output: "ML-integrated automated test tooling"
          }
        }
      },
      projects: {
        kicker: "VERIFIED OPEN-SOURCE & ACADEMIC REPOSITORIES",
        title: "Shipped Platforms, APIs & Systems",
        subtitle: "Click any project card to inspect full architecture details or open its verified GitHub repository.",
        statusAll: "Showing all 6 projects",
        statusFiltered: "Showing {count} of 6 projects",
        filterAria: "Filter projects by category",
        inspect: "Inspect Details",
        filters: {
          all: "All",
          fullstack: "Full-Stack",
          backend: "Backend",
          systems: "Systems / Games"
        },
        items: {
          garasale: {
            role: "Full-stack Developer",
            summary: "Comprehensive online goods marketplace built with PHP Laravel and deployed on Google Cloud Run, Cloud Storage, and Cloud SQL (MySQL)."
          },
          auction: {
            role: "Full-stack Developer",
            summary: "OOAD online auction platform in Laravel deployed on GCP, supporting registration, item management, real-time bidding, and payment integration."
          },
          magicpost: {
            role: "Full-stack Developer",
            summary: "Web-based delivery management platform featuring a Laravel REST API backend, React.js frontend, and MySQL database."
          },
          mysound: {
            role: "Backend Developer",
            summary: "Music application backend built with Laravel, integrating the YTMusic API for content access and SQLite for local device storage."
          },
          bomberman: {
            role: "Java Developer",
            summary: "Classic Bomberman desktop game developed collaboratively in Java and JavaSwing with tile-map entities, collisions, and AI opponents."
          },
          brickbreak: {
            role: "C++ Developer",
            summary: "Arcade BrickBreak desktop game built from scratch in C++ and SDL2 featuring custom game loop, physics collisions, and rendering."
          }
        }
      },
      honors: {
        kicker: "05 // RECOGNITION & COMMUNITY",
        title: "Honors, Scholarships & Volunteering",
        items: {
          excellence: {
            title: "Full-term Excellence Scholarship 2024",
            org: "UET-VNU · Hanoi, Vietnam"
          },
          research: {
            title: "Awarded in the Faculty-Level Student Research Competition",
            org: "UET-VNU · Hanoi, Vietnam"
          },
          encouragement: {
            title: "Academic Encouragement Scholarship",
            org: "UET-VNU · Three Consecutive Years"
          }
        }
      },
      community: {
        kicker: "EXTRACURRICULAR & COMMUNITY",
        date: "Dec 2019 – Present",
        role: "Member — Hanoi Blood Association",
        location: "Hanoi, Vietnam",
        desc: "Volunteered continuously in blood donation mobilization campaigns across Hanoi, supporting community outreach and donor coordination."
      },
      contact: {
        kicker: "06 // DIRECT CHANNELS",
        title: "Let's Connect on AI Agents, MLOps & Systems Engineering",
        subtitle: "Based in Hanoi, Vietnam. Reach out directly via email, phone, or GitHub — or print this portfolio as a clean CV snapshot.",
        emailLabel: "EMAIL",
        phoneLabel: "PHONE"
      },
      footer: {
        caption: "Built with self-contained HTML5, CSS3 & Vanilla JS — zero external CDNs.",
        backToTop: "Back to top ↑"
      },
      modal: {
        closeAria: "Close project details",
        highlightsLabel: "IMPLEMENTATION HIGHLIGHTS",
        stackLabel: "ARCHITECTURE & STACK",
        openRepo: "View Source on GitHub",
        close: "Close"
      },
      cmd: {
        title: "Command Palette",
        placeholder: "Type a command, section, or project...",
        inputAria: "Search commands",
        closeAria: "Close Command Palette",
        hintNav: "↑↓ Navigate · Enter Select · Esc Close",
        empty: "No matching commands found.",
        groups: {
          nav: "Navigate",
          action: "Action",
          project: "Project"
        }
      },
      error404: {
        kicker: "DIAGNOSTIC // ROUTE_NOT_FOUND",
        title: "Signal Lost — Page Not Found",
        desc: "The requested route could not be resolved on this node. Return to the main engineering profile or inspect repositories on GitHub.",
        backHome: "Back to Portfolio",
        githubLink: "Visit GitHub"
      }
    },
    vi: {
      meta: {
        homeTitle: "Nguyễn Quang Thành — Kỹ sư Phần mềm (AI Agents & MLOps)",
        homeDesc: "Hồ sơ cá nhân của Nguyễn Quang Thành — Kỹ sư Phần mềm chuyên về AI Agents, MLOps, tự động hóa kiểm thử đơn vị C/C++ và kiểm thử hệ thống Automotive IVI/CAN tại FPT Software.",
        notFoundTitle: "404 — Không tìm thấy trang | Nguyễn Quang Thành"
      },
      skipLink: "Chuyển đến nội dung chính",
      nav: {
        roleBadge: "AI Agents & MLOps",
        ariaLabel: "Điều hướng chính",
        mobileAria: "Điều hướng di động",
        about: "Giới thiệu",
        experience: "Kinh nghiệm",
        skills: "Kỹ năng",
        projects: "Dự án",
        honors: "Thành tích",
        contact: "Liên hệ",
        cmdAria: "Mở Bảng Lệnh Nhanh (Ctrl+K)",
        cmdShort: "Tìm nhanh",
        langAria: "Chuyển ngôn ngữ sang tiếng Anh",
        themeAria: "Chuyển sang giao diện sáng",
        themeAriaToLight: "Chuyển sang giao diện sáng",
        themeAriaToDark: "Chuyển sang giao diện tối",
        menuAria: "Mở menu điều hướng",
        menuAriaOpen: "Mở menu điều hướng",
        menuAriaClose: "Đóng menu điều hướng"
      },
      actions: {
        copyEmail: "Sao chép Email",
        copyPhone: "Sao chép SĐT",
        printCv: "In CV",
        openCmd: "Bảng Lệnh Nhanh",
        visitGithub: "Mở GitHub"
      },
      labels: {
        phoneShort: "điện thoại"
      },
      toast: {
        emailCopied: "Đã sao chép email: thanhaxt342@gmail.com",
        phoneCopied: "Đã sao chép SĐT: (+84) 332258398",
        copyFailed: "Trình duyệt chặn clipboard — vui lòng sao chép thủ công.",
        themeLight: "Đã chuyển sang giao diện Sáng",
        themeDark: "Đã chuyển sang giao diện Tối",
        langChanged: "Đã chuyển ngôn ngữ sang Tiếng Việt"
      },
      hero: {
        status: "FPT Software · Hà Nội, Việt Nam",
        avatarAlt: "Ảnh chân dung Nguyễn Quang Thành",
        aka: "Thanh Nguyen Quang",
        roleLine: "Kỹ sư Phần mềm — AI Agents & MLOps",
        summary: "Xây dựng các hệ thống AI Agent tự chủ cho kiểm thử đơn vị C/C++ (UT) và kiểm thử hệ thống giải trí ô tô nhúng IVI/CAN, trên nền tảng hạ tầng MLOps CI/CD thực chiến và nghiên cứu sinh dữ liệu kiểm thử tại SQALab, UET-VNU.",
        ctaProjects: "Khám phá Hệ thống & Dự án",
        statGpa: "GPA Cử nhân CNTT · UET-VNU",
        statFpt: "AI Agents · IVI/CAN · MLOps",
        statResearch: "Nghiên cứu sinh dữ liệu UT C/C++"
      },
      console: {
        ariaLabel: "Bảng điều khiển Telemetry AI Agent tương tác",
        tabsAria: "Kịch bản Telemetry AI Agent",
        live: "MÔ PHỎNG · ĐANG CHẠY",
        paused: "MÔ PHỎNG",
        pauseAria: "Tạm dừng mô phỏng telemetry",
        playAria: "Chạy mô phỏng telemetry",
        stepAria: "Chuyển sang bước tiếp theo",
        restartAria: "Chạy lại mô phỏng từ đầu",
        reducedNotice: "Đang bật chế độ Giảm chuyển động — hiển thị toàn bộ kịch bản mô phỏng.",
        tabs: {
          ut: "AI Agent UT C/C++",
          ivi: "Ô tô IVI / CAN",
          mlops: "MLOps CI/CD"
        },
        metrics: {
          target: "MỤC TIÊU",
          protocol: "CÔNG NGHỆ",
          result: "BƯỚC MÔ PHỎNG"
        },
        caption: "Mô phỏng quy trình kỹ thuật · Nhấn Play hoặc Step để xem từng bước",
        idleCue: "Sẵn sàng — nhấn Play hoặc Step để chạy 5 bước mô phỏng."
      },
      about: {
        kicker: "01 // HỒ SƠ KỸ THUẬT",
        title: "Kết nối AI Agent Tự chủ, Kiểm thử Nhúng & Hạ tầng MLOps",
        subtitle: "Từ nghiên cứu thuật toán tự động sinh dữ liệu kiểm thử C/C++ tại phòng lab SQALab (UET-VNU) đến triển khai AI Agent và hạ tầng MLOps CI/CD tại FPT Software.",
        pillars: {
          agentTag: "TÁC TỬ KIỂM THỬ TỰ CHỦ",
          agentTitle: "AI Agent cho C/C++ & Hệ thống Nhúng",
          agentDesc: "Thiết kế các tác tử kiểm thử tự động kết hợp LLM và phân tích chương trình cho mã nguồn C/C++: sinh ca kiểm thử biên, thực thi trong môi trường cô lập và xác minh kết quả tự động.",
          iviTag: "HỆ THỐNG Ô TÔ IVI / CAN",
          iviTitle: "Kiểm thử Thiết bị Thực & Bus CAN",
          iviDesc: "Tự động hóa kiểm thử hệ thống đầu-cuối trên phần cứng mục tiêu gồm cụm đồng hồ kỹ thuật số (Meter) và màn hình trung tâm (Head Unit - HU) thông qua giao thức CAN.",
          mlopsTag: "HẠ TẦNG MLOPS",
          mlopsTitle: "Triển khai Mô hình & CI/CD",
          mlopsDesc: "Xây dựng pipeline MLOps chuẩn hóa để huấn luyện, đóng gói, triển khai và giám sát mô hình học máy tích hợp trực tiếp vào công cụ kiểm thử phần mềm ô tô.",
          researchTag: "SQALAB · UET-VNU",
          researchTitle: "Nền tảng Nghiên cứu & Học thuật",
          researchDesc: "Tốt nghiệp Cử nhân CNTT tại UET-VNU với GPA 3.8 / 4.0; tham gia nghiên cứu sinh dữ liệu kiểm thử tự động và phát triển công cụ kiểm thử C/C++ bằng Java hợp tác cùng FPT Software."
        }
      },
      experience: {
        kicker: "02 // KINH NGHIỆM & HỌC VẤN",
        title: "Hành trình Kỹ sư & Nghiên cứu",
        filterAria: "Lọc kinh nghiệm theo đơn vị",
        filters: {
          all: "Tất cả (4)",
          fpt: "FPT Software (3)",
          research: "Nghiên cứu (1)"
        },
        items: {
          ut: {
            role: "Kỹ sư Phần mềm — AI Agent cho Kiểm thử Đơn vị C/C++",
            date: "11/2026 – Hiện tại",
            b1: "Kiến trúc và phát triển hệ thống AI Agent tự động hóa quy trình Kiểm thử Đơn vị (UT) cho các codebase C/C++.",
            b2: "Tự động hóa sinh test case, thực thi kiểm thử và xác minh kết quả nhằm nâng cao độ tin cậy và hiệu suất thẩm định phần mềm C/C++ mức thấp."
          },
          ivi: {
            role: "Kỹ sư Phần mềm — AI Agent cho Kiểm thử Hệ thống Automotive IVI",
            date: "01/2026 – 10/2026",
            b1: "Thiết kế và phát triển hệ thống AI Agent tự chủ thực thi ca kiểm thử hệ thống trên nền tảng giải trí ô tô nhúng (IVI).",
            b2: "Tích hợp kiểm thử tự động đầu-cuối trên các thiết bị phần cứng mục tiêu gồm cụm đồng hồ kỹ thuật số (Meter) và màn hình trung tâm (HU) qua giao thức CAN."
          },
          mlops: {
            role: "Kỹ sư Phần mềm, MLOps",
            date: "12/2024 – 12/2025",
            b1: "Phát triển công cụ kiểm thử tự động cho các dự án phần mềm nhúng ô tô.",
            b2: "Thiết kế và triển khai hạ tầng AI tích hợp các mô hình học máy vào công cụ kiểm thử tự động.",
            b3: "Xây dựng các pipeline MLOps quản lý huấn luyện, triển khai và giám sát mô hình trong quy trình CI/CD."
          },
          sqalab: {
            org: "SQALab (Phòng thí nghiệm Đảm bảo Chất lượng Phần mềm), UET-VNU · Hà Nội, Việt Nam",
            role: "Nghiên cứu viên Sinh viên",
            date: "02/2023 – 12/2024",
            b1: "Nghiên cứu các thuật toán tự động sinh dữ liệu kiểm thử cho kiểm thử đơn vị (Unit Testing).",
            b2: "Tham gia phát triển công cụ kiểm thử tự động cho mã nguồn C/C++ (dự án hợp tác với FPT Software), cài đặt bằng ngôn ngữ Java."
          }
        }
      },
      education: {
        ariaLabel: "Học vấn",
        kicker: "HỌC VẤN",
        date: "09/2021 – 12/2024",
        degree: "Cử nhân Công nghệ Thông tin",
        institution: "UET-VNU (Trường Đại học Công nghệ — Đại học Quốc gia Hà Nội)",
        location: "Hà Nội, Việt Nam",
        gpaLabel: "Điểm trung bình tích lũy (GPA)",
        focusTitle: "Trọng tâm Đào tạo",
        f1: "Đảm bảo chất lượng phần mềm & Tự động sinh dữ liệu kiểm thử (SQALab)",
        f2: "Phân tích thiết kế hướng đối tượng (OOAD), Điện toán đám mây & Hệ thống Web",
        f3: "Học bổng Xuất sắc Toàn khóa 2024 & Giải thưởng Nghiên cứu Khoa học Sinh viên"
      },
      skills: {
        kicker: "03 // NĂNG LỰC KỸ THUẬT",
        title: "Kỹ năng & Hệ sinh thái Công nghệ",
        statusAll: "Đang hiển thị cả 7 nhóm kỹ năng",
        statusFiltered: "Đang hiển thị {count} / 7 nhóm kỹ năng",
        filterAria: "Lọc kỹ năng theo nhóm",
        englishLevel: "Tiếng Anh (B1)",
        filters: {
          all: "Tất cả",
          ai: "AI & MLOps",
          embedded: "Nhúng & Kiểm thử",
          programming: "Lập trình",
          devops: "DevOps & Backend",
          frameworks: "Framework & Ngôn ngữ"
        },
        groups: {
          ai: { cat: "AI & MLOps" },
          embedded: { cat: "Nhúng & Kiểm thử" },
          programming: { cat: "Ngôn ngữ Lập trình" },
          devops: { cat: "DevOps & Quản lý Mã nguồn" },
          backend: { cat: "Back-end & Cơ sở dữ liệu" },
          frameworks: { cat: "Frameworks" },
          os: { cat: "Hệ điều hành & Ngoại ngữ" }
        }
      },
      featured: {
        kicker: "04 // HỆ THỐNG THỰC TẾ & NGHIÊN CỨU NỔI BẬT",
        title: "Kiến trúc AI Agent & Hạ tầng MLOps Cốt lõi",
        subtitle: "Các hệ thống triển khai tại FPT Software và công cụ nghiên cứu tại SQALab (UET-VNU). Mã nguồn nội bộ được giữ kín; các kho mã nguồn mở đã xác minh nằm ngay bên dưới.",
        proprietary: "Nội bộ Doanh nghiệp · Không công khai repo",
        flow: {
          input: "ĐẦU VÀO",
          agent: "LUỒNG XỬ LÝ AGENT",
          pipeline: "PIPELINE",
          targets: "MỤC TIÊU",
          output: "KẾT QUẢ"
        },
        items: {
          ut: {
            badge: "FPT Software · 11/2026 – Hiện tại",
            title: "AI Agent cho Kiểm thử Đơn vị C/C++ (UT)",
            desc: "Kiến trúc và phát triển hệ thống AI Agent tự động hóa trọn vẹn quy trình kiểm thử đơn vị cho mã nguồn C/C++ mức thấp.",
            input: "Các đơn vị mã nguồn C/C++ & giao diện hàm",
            agent: "Sinh ca kiểm thử → thực thi → xác minh kết quả",
            output: "Thẩm định UT C/C++ tin cậy & tự động"
          },
          ivi: {
            badge: "FPT Software · 01/2026 – 10/2026",
            title: "AI Agent Tự chủ Kiểm thử Hệ thống IVI / CAN",
            desc: "Thiết kế hệ thống AI Agent tự chủ thực thi ca kiểm thử hệ thống trên phần cứng giải trí ô tô nhúng (IVI).",
            input: "Đặc tả ca kiểm thử hệ thống ô tô IVI",
            agent: "Thực thi tự động qua giao thức bus CAN",
            output: "Cụm đồng hồ số (Meter) & Head Unit (HU)"
          },
          mlops: {
            badge: "FPT & SQALab · 02/2023 – 12/2025",
            title: "Hạ tầng MLOps & Công cụ Kiểm thử Tự động",
            desc: "Xây dựng hạ tầng MLOps CI/CD tích hợp mô hình học máy vào công cụ kiểm thử ô tô, kế thừa nghiên cứu sinh test C/C++ bằng Java tại SQALab.",
            input: "Dự án phần mềm nhúng ô tô & AST C/C++",
            agent: "Huấn luyện mô hình → triển khai CI/CD → giám sát",
            output: "Công cụ kiểm thử tự động tích hợp AI/ML"
          }
        }
      },
      projects: {
        kicker: "KHO MÃ NGUỒN MỞ & DỰ ÁN HỌC THUẬT ĐÃ XÁC MINH",
        title: "Nền tảng Web, API & Hệ thống đã triển khai",
        subtitle: "Nhấn vào bất kỳ thẻ dự án nào để xem chi tiết kiến trúc hoặc mở trực tiếp kho mã nguồn GitHub.",
        statusAll: "Đang hiển thị cả 6 dự án",
        statusFiltered: "Đang hiển thị {count} / 6 dự án",
        filterAria: "Lọc dự án theo lĩnh vực",
        inspect: "Xem chi tiết",
        filters: {
          all: "Tất cả",
          fullstack: "Full-Stack",
          backend: "Backend",
          systems: "Hệ thống / Game"
        },
        items: {
          garasale: {
            role: "Lập trình viên Full-stack",
            summary: "Nền tảng thương mại mua bán hàng hóa trực tuyến viết bằng PHP Laravel, triển khai trên Google Cloud Run, Cloud Storage và Cloud SQL (MySQL)."
          },
          auction: {
            role: "Lập trình viên Full-stack",
            summary: "Hệ thống đấu giá trực tuyến thiết kế theo chuẩn OOAD bằng Laravel triển khai trên GCP, hỗ trợ đăng ký, quản lý vật phẩm, đấu giá thời gian thực và thanh toán."
          },
          magicpost: {
            role: "Lập trình viên Full-stack",
            summary: "Nền tảng quản lý chuyển phát trên nền Web với backend Laravel REST API, frontend React.js và cơ sở dữ liệu MySQL."
          },
          mysound: {
            role: "Lập trình viên Backend",
            summary: "Backend ứng dụng nghe nhạc xây dựng bằng Laravel, tích hợp YTMusic API để truy xuất nội dung nhạc và SQLite lưu trữ cục bộ trên thiết bị."
          },
          bomberman: {
            role: "Lập trình viên Java",
            summary: "Trò chơi Bomberman cổ điển phát triển theo nhóm bằng Java và JavaSwing với hệ thống bản đồ ô, xử lý va chạm và AI đối thủ."
          },
          brickbreak: {
            role: "Lập trình viên C++",
            summary: "Trò chơi arcade BrickBreak xây dựng từ đầu bằng C++ và SDL2 với vòng lặp game, vật lý va chạm và đồ họa mượt mà."
          }
        }
      },
      honors: {
        kicker: "05 // VINH DANH & CỘNG ĐỒNG",
        title: "Giải thưởng, Học bổng & Hoạt động Xã hội",
        items: {
          excellence: {
            title: "Học bổng Xuất sắc Toàn khóa 2024",
            org: "UET-VNU · Hà Nội, Việt Nam"
          },
          research: {
            title: "Đạt giải tại Hội nghị Nghiên cứu Khoa học Sinh viên cấp Khoa",
            org: "UET-VNU · Hà Nội, Việt Nam"
          },
          encouragement: {
            title: "Học bổng Khuyến khích Học tập",
            org: "UET-VNU · Ba năm liên tiếp (2024, 2023, 2022)"
          }
        }
      },
      community: {
        kicker: "HOẠT ĐỘNG NGOẠI KHÓA & CỘNG ĐỒNG",
        date: "12/2019 – Hiện tại",
        role: "Thành viên — Hội Máu Hà Nội",
        location: "Hà Nội, Việt Nam",
        desc: "Tích cực tham gia tình nguyện trong các chiến dịch vận động hiến máu nhân đạo tại Hà Nội, hỗ trợ điều phối người hiến máu và truyền thông cộng đồng."
      },
      contact: {
        kicker: "06 // KÊNH LIÊN HỆ TRỰC TIẾP",
        title: "Kết nối về AI Agents, MLOps & Kỹ thuật Hệ thống",
        subtitle: "Đang làm việc tại Hà Nội, Việt Nam. Liên hệ trực tiếp qua email, số điện thoại, GitHub hoặc in trang hồ sơ này thành bản CV chuẩn.",
        emailLabel: "EMAIL",
        phoneLabel: "ĐIỆN THOẠI"
      },
      footer: {
        caption: "Xây dựng hoàn toàn bằng HTML5, CSS3 & Vanilla JS nội bộ — không phụ thuộc CDN ngoài.",
        backToTop: "Lên đầu trang ↑"
      },
      modal: {
        closeAria: "Đóng chi tiết dự án",
        highlightsLabel: "ĐIỂM NỔI BẬT TRIỂN KHAI",
        stackLabel: "KIẾN TRÚC & CÔNG NGHỆ",
        openRepo: "Xem mã nguồn trên GitHub",
        close: "Đóng"
      },
      cmd: {
        title: "Bảng Lệnh Nhanh",
        placeholder: "Nhập lệnh, mục lục hoặc tên dự án...",
        inputAria: "Tìm kiếm lệnh",
        closeAria: "Đóng Bảng Lệnh Nhanh",
        hintNav: "↑↓ Di chuyển · Enter Chọn · Esc Đóng",
        empty: "Không tìm thấy lệnh phù hợp.",
        groups: {
          nav: "Đi tới",
          action: "Tác vụ",
          project: "Dự án"
        }
      },
      error404: {
        kicker: "CHẨN ĐOÁN // KHÔNG_TÌM_THẤY_ĐƯỜNG_DẪN",
        title: "Mất tín hiệu — Trang không tồn tại",
        desc: "Đường dẫn bạn truy cập không khả dụng trên hệ thống. Vui lòng quay lại trang hồ sơ chính hoặc xem các dự án trên GitHub.",
        backHome: "Quay lại Trang chủ",
        githubLink: "Mở GitHub"
      }
    }
  };

  const AGENT_SCENARIOS = {
    ut: {
      streamName: "ut-agent-cpp",
      target: "can_frame_parser.cpp",
      engine: "AST + Symbolic Agent",
      steps: {
        en: [
          { time: "00:00.12", tag: "[AST]", tone: "info", status: "Step 1/5 · AST", msg: "Parsing C/C++ translation unit and extracting CFG branch predicates." },
          { time: "00:00.48", tag: "[GEN]", tone: "agent", status: "Step 2/5 · Synth", msg: "Synthesizing boundary, overflow & null-pointer UT vectors autonomously." },
          { time: "00:01.05", tag: "[RUN]", tone: "exec", status: "Step 3/5 · Exec", msg: "Compiling unit test harness in isolated Linux sandbox and executing." },
          { time: "00:01.44", tag: "[CHK]", tone: "info", status: "Step 4/5 · Verify", msg: "Verifying assertions, return codes, and pointer safety invariants." },
          { time: "00:01.82", tag: "[PASS]", tone: "pass", status: "Step 5/5 · Verified", msg: "Sample C++ unit test suite generated, executed & verified." }
        ],
        vi: [
          { time: "00:00.12", tag: "[AST]", tone: "info", status: "Bước 1/5 · AST", msg: "Phân tích đơn vị dịch C/C++ và trích xuất điều kiện rẽ nhánh CFG." },
          { time: "00:00.48", tag: "[GEN]", tone: "agent", status: "Bước 2/5 · Sinh UT", msg: "Tự động tổng hợp vector kiểm thử giá trị biên, tràn số và con trỏ null." },
          { time: "00:01.05", tag: "[RUN]", tone: "exec", status: "Bước 3/5 · Chạy", msg: "Biên dịch harness trong sandbox Linux cô lập và thực thi bộ test." },
          { time: "00:01.44", tag: "[CHK]", tone: "info", status: "Bước 4/5 · Xác minh", msg: "Đối chiếu các assertion, mã trả về và tính toàn vẹn bộ nhớ." },
          { time: "00:01.82", tag: "[PASS]", tone: "pass", status: "Bước 5/5 · Xác minh", msg: "Bộ ca kiểm thử đơn vị C++ mẫu đã được sinh, chạy và xác minh." }
        ]
      }
    },
    ivi: {
      streamName: "ivi-can-system",
      target: "Meter + Head Unit (HU)",
      engine: "CAN Bus Protocol",
      steps: {
        en: [
          { time: "00:00.09", tag: "[CAN]", tone: "info", status: "Step 1/5 · Bus Init", msg: "Attaching autonomous system-test agent to automotive CAN interface." },
          { time: "00:00.41", tag: "[GEN]", tone: "agent", status: "Step 2/5 · Frame", msg: "Dispatching ignition & infotainment mode frames to Head Unit (HU)." },
          { time: "00:00.89", tag: "[RUN]", tone: "exec", status: "Step 3/5 · Sync", msg: "Validating synchronized state across Head Unit (HU) & digital Meter." },
          { time: "00:01.30", tag: "[CHK]", tone: "info", status: "Step 4/5 · Telemetry", msg: "Sampling instrument cluster (Meter) CAN frame responses." },
          { time: "00:01.71", tag: "[PASS]", tone: "pass", status: "Step 5/5 · Verified", msg: "End-to-end IVI HU + Meter hardware targets verified over CAN." }
        ],
        vi: [
          { time: "00:00.09", tag: "[CAN]", tone: "info", status: "Bước 1/5 · Khởi tạo", msg: "Kết nối AI Agent kiểm thử hệ thống vào giao tiếp CAN ô tô." },
          { time: "00:00.41", tag: "[GEN]", tone: "agent", status: "Bước 2/5 · Gửi Frame", msg: "Phát khung tín hiệu khóa điện & chế độ giải trí tới Head Unit (HU)." },
          { time: "00:00.89", tag: "[RUN]", tone: "exec", status: "Bước 3/5 · Đồng bộ", msg: "Thực thi kiểm thử đồng bộ giữa Head Unit (HU) và đồng hồ Meter." },
          { time: "00:01.30", tag: "[CHK]", tone: "info", status: "Bước 4/5 · Phản hồi", msg: "Thu mẫu khung phản hồi CAN từ cụm đồng hồ kỹ thuật số (Meter)." },
          { time: "00:01.71", tag: "[PASS]", tone: "pass", status: "Bước 5/5 · Xác minh", msg: "Hoàn tất kiểm thử đầu-cuối trên phần cứng IVI HU + Meter qua CAN." }
        ]
      }
    },
    mlops: {
      streamName: "mlops-cicd-pipe",
      target: "AutoTest ML Pipeline",
      engine: "Docker + CI/CD",
      steps: {
        en: [
          { time: "00:00.15", tag: "[DAT]", tone: "info", status: "Step 1/5 · Ingest", msg: "Ingesting embedded automotive test logs and feature vectors." },
          { time: "00:00.62", tag: "[TRN]", tone: "agent", status: "Step 2/5 · Train", msg: "Running CI/CD model training & validation quality gate." },
          { time: "00:01.18", tag: "[DEP]", tone: "exec", status: "Step 3/5 · Deploy", msg: "Packaging model service with Docker & integrating into test runner." },
          { time: "00:01.56", tag: "[MON]", tone: "info", status: "Step 4/5 · Monitor", msg: "Monitoring deployed model inference & stability across CI/CD runs." },
          { time: "00:01.94", tag: "[PASS]", tone: "pass", status: "Step 5/5 · Active", msg: "MLOps training, deployment & monitoring pipeline active in CI/CD." }
        ],
        vi: [
          { time: "00:00.15", tag: "[DAT]", tone: "info", status: "Bước 1/5 · Nạp dữ liệu", msg: "Thu thập log kiểm thử nhúng ô tô và trích xuất đặc trưng cho pipeline." },
          { time: "00:00.62", tag: "[TRN]", tone: "agent", status: "Bước 2/5 · Huấn luyện", msg: "Chạy huấn luyện mô hình trong CI/CD và kiểm định ngưỡng chất lượng." },
          { time: "00:01.18", tag: "[DEP]", tone: "exec", status: "Bước 3/5 · Triển khai", msg: "Đóng gói dịch vụ mô hình bằng Docker và tích hợp vào bộ kiểm thử." },
          { time: "00:01.56", tag: "[MON]", tone: "info", status: "Bước 4/5 · Giám sát", msg: "Giám sát suy luận mô hình và độ ổn định qua các lượt chạy CI/CD." },
          { time: "00:01.94", tag: "[PASS]", tone: "pass", status: "Bước 5/5 · Sẵn sàng", msg: "Pipeline huấn luyện, triển khai & giám sát MLOps vận hành trong CI/CD." }
        ]
      }
    }
  };

  const PROJECT_DETAILS = {
    garasale: {
      title: "Garasale Project",
      year: "2024",
      repo: "https://github.com/quang1409thanh/garasales",
      tags: ["PHP", "Laravel", "Google Cloud Run", "Cloud Storage", "Cloud SQL (MySQL)"],
      en: {
        role: "Full-stack Developer",
        summary: "Comprehensive online marketplace platform for buying and selling goods, built in PHP Laravel and operated on Google Cloud infrastructure.",
        bullets: [
          "Implemented full user authentication, product listing CRUD, search & filter indexing, transaction workflows, and notification delivery.",
          "Deployed containerized application services on Google Cloud Run with horizontal scalability.",
          "Integrated Google Cloud Storage for resilient media hosting and Google Cloud SQL (MySQL) for relational persistence."
        ]
      },
      vi: {
        role: "Lập trình viên Full-stack",
        summary: "Nền tảng thương mại trực tuyến toàn diện phục vụ mua bán hàng hóa, xây dựng bằng PHP Laravel và vận hành trên hạ tầng Google Cloud.",
        bullets: [
          "Triển khai đầy đủ tính năng xác thực người dùng, quản lý sản phẩm (CRUD), tìm kiếm/lọc nâng cao, xử lý giao dịch và hệ thống thông báo.",
          "Đóng gói và triển khai ứng dụng trên Google Cloud Run.",
          "Kết hợp Google Cloud Storage để lưu trữ hình ảnh và Google Cloud SQL (MySQL) cho dữ liệu giao dịch."
        ]
      }
    },
    auction: {
      title: "Auction Online Project",
      year: "2024",
      repo: "https://github.com/quang1409thanh/ooad",
      tags: ["Laravel", "Google Cloud Platform", "OOAD", "UML Diagrams", "MySQL"],
      en: {
        role: "Full-stack Developer",
        summary: "Object-Oriented Analysis and Design (OOAD) online auction platform engineered with Laravel and deployed on Google Cloud Platform (GCP).",
        bullets: [
          "Built core workflows including user registration, auction item lifecycle management, real-time bidding updates, and payment integration.",
          "Modeled system architecture using use-case diagrams, class diagrams, and sequence diagrams prior to implementation.",
          "Deployed and verified end-to-end platform reliability on Google Cloud Platform."
        ]
      },
      vi: {
        role: "Lập trình viên Full-stack",
        summary: "Nền tảng đấu giá trực tuyến phát triển trong học phần Phân tích & Thiết kế Hướng đối tượng (OOAD) bằng Laravel và triển khai trên GCP.",
        bullets: [
          "Xây dựng các chức năng cốt lõi: đăng ký người dùng, quản lý phiên đấu giá, đặt giá theo thời gian thực và tích hợp thanh toán.",
          "Thiết kế bài bản theo phương pháp OOAD với biểu đồ use-case, class diagram và sequence diagram.",
          "Triển khai hệ thống hoạt động ổn định trên nền tảng Google Cloud Platform (GCP)."
        ]
      }
    },
    magicpost: {
      title: "Magic Post",
      year: "2023",
      repo: "https://github.com/quang1409thanh/webApi",
      tags: ["Laravel", "React.js", "MySQL", "REST API"],
      en: {
        role: "Full-stack Developer",
        summary: "Web-based delivery and parcel logistics management system combining a decoupled Laravel API backend with a React.js single-page frontend.",
        bullets: [
          "Architected RESTful endpoints in Laravel covering parcel tracking, hub routing, and role-based delivery operations.",
          "Built responsive React.js views communicating cleanly with the API and persisted structured logistics state in MySQL."
        ]
      },
      vi: {
        role: "Lập trình viên Full-stack",
        summary: "Hệ thống quản lý giao nhận bưu phẩm trên nền Web kết hợp backend Laravel REST API, frontend React.js và cơ sở dữ liệu MySQL.",
        bullets: [
          "Thiết kế hệ thống REST API trên Laravel phục vụ tra cứu vận đơn, điều phối điểm tập kết và phân quyền vận hành.",
          "Phát triển giao diện React.js tương tác mượt mà và lưu trữ dữ liệu vận chuyển trong MySQL."
        ]
      }
    },
    mysound: {
      title: "MySound",
      year: "2023",
      repo: "https://github.com/TORIOP23/MySound",
      tags: ["Laravel", "YTMusic API", "SQLite", "Backend"],
      en: {
        role: "Backend Developer",
        summary: "Backend-focused music streaming software integrating external music catalog APIs with local SQLite persistence.",
        bullets: [
          "Engineered core Laravel backend services integrating the YTMusic API to fetch and organize streaming tracks and metadata.",
          "Implemented SQLite local storage support on user devices for responsive offline metadata caching and playlist state."
        ]
      },
      vi: {
        role: "Lập trình viên Backend",
        summary: "Ứng dụng nghe nhạc tập trung vào kiến trúc backend Laravel, kết nối API âm nhạc trực tuyến và lưu trữ cục bộ.",
        bullets: [
          "Phát triển các dịch vụ backend trên Laravel tích hợp YTMusic API để truy xuất và chuẩn hóa dữ liệu bài hát.",
          "Triển khai SQLite lưu trữ cục bộ trên thiết bị người dùng cho danh sách phát và dữ liệu đệm."
        ]
      }
    },
    bomberman: {
      title: "Bomberman Game",
      year: "2022",
      repo: "https://github.com/quang1409thanh/mybomberman",
      tags: ["Java", "JavaSwing", "OOP", "Desktop Game"],
      en: {
        role: "Java Developer",
        summary: "Collaborative desktop Bomberman implementation written in Java and JavaSwing for a university software engineering project.",
        bullets: [
          "Implemented tile-map loading, entity hierarchies, bomb detonation timers, collision detection, and enemy pathing behaviors.",
          "Collaborated via Git workflow to structure clean object-oriented rendering and input loops."
        ]
      },
      vi: {
        role: "Lập trình viên Java",
        summary: "Trò chơi Bomberman trên desktop phát triển hợp tác bằng Java và JavaSwing trong đồ án đại học.",
        bullets: [
          "Xây dựng hệ thống nạp bản đồ, phân cấp đối tượng OOP, cơ chế đặt bom, xử lý va chạm và hành vi quái.",
          "Phối hợp phát triển theo nhóm với quy trình quản lý mã nguồn rõ ràng."
        ]
      }
    },
    brickbreak: {
      title: "BrickBreak Game",
      year: "2021",
      repo: "https://github.com/quang1409thanh/projectcuoiki",
      tags: ["C++", "SDL2", "2D Rendering", "Game Physics"],
      en: {
        role: "C++ Developer",
        summary: "Arcade BrickBreak game built in C++ and SDL2 featuring low-level frame timing, physics reflection, and sprite rendering.",
        bullets: [
          "Developed a complete C++ game loop using SDL2 for window management, keyboard events, and hardware-accelerated 2D textures.",
          "Implemented ball-paddle/brick collision geometry, score state, and level progression."
        ]
      },
      vi: {
        role: "Lập trình viên C++",
        summary: "Trò chơi arcade BrickBreak lập trình bằng C++ và thư viện SDL2 với vòng lặp game và xử lý vật lý va chạm 2D.",
        bullets: [
          "Xây dựng vòng lặp game C++ hoàn chỉnh dùng SDL2 để quản lý cửa sổ, sự kiện bàn phím và kết xuất đồ họa 2D.",
          "Cài đặt thuật toán phản xạ va chạm bóng-thanh đỡ-gạch, hệ thống điểm số và màn chơi."
        ]
      }
    }
  };

  function safeGetStorage(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // Ignore storage quota or restricted context errors
    }
  }

  function getNestedValue(obj, path) {
    return path.split(".").reduce(function (acc, part) {
      return acc && typeof acc === "object" ? acc[part] : undefined;
    }, obj);
  }

  function trapFocus(container, event) {
    if (event.key !== "Tab") {
      return;
    }
    const focusables = Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });

    if (focusables.length === 0) {
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function syncBodyScrollLock() {
    const modal = document.getElementById("project-modal");
    const cmd = document.getElementById("cmd-palette");
    const hasOpenOverlay = Boolean((modal && !modal.hidden) || (cmd && !cmd.hidden));
    document.body.classList.toggle("is-modal-open", hasOpenOverlay);
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region || !message) {
      return;
    }

    while (region.children.length >= 2) {
      region.firstElementChild.remove();
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);

    window.setTimeout(function () {
      toast.remove();
    }, 2800);
  }

  function copyToClipboard(text, successMsg, failMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMsg);
        },
        function () {
          fallbackCopy(text, successMsg, failMsg);
        }
      );
      return;
    }
    fallbackCopy(text, successMsg, failMsg);
  }

  function fallbackCopy(text, successMsg, failMsg) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    try {
      const ok = document.execCommand("copy");
      showToast(ok ? successMsg : failMsg);
    } catch (_err) {
      showToast(failMsg);
    }
    helper.remove();
  }

  function initPortfolio() {
    document.documentElement.classList.add("js-ready");

    const pageType = document.body.getAttribute("data-page") || "home";
    const savedTheme = safeGetStorage(STORAGE_KEYS.theme, "dark");
    const savedLang = safeGetStorage(STORAGE_KEYS.lang, "en");

    const state = {
      theme: savedTheme === "light" ? "light" : "dark",
      lang: savedLang === "vi" ? "vi" : "en",
      activeProjectId: null,
      skillFilterCount: 7,
      projectFilterCount: 6,
      skillFilterActive: "all",
      projectFilterActive: "all",
      refreshCanvasTheme: null,
      refreshConsoleLocale: null,
      refreshModalLocale: null
    };

    function t(key) {
      const val = getNestedValue(I18N[state.lang], key);
      return val !== undefined ? val : getNestedValue(I18N.en, key) || "";
    }

    function applyTheme(theme, announce) {
      state.theme = theme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      safeSetStorage(STORAGE_KEYS.theme, state.theme);

      const themeMeta = document.getElementById("theme-color-meta");
      if (themeMeta) {
        themeMeta.setAttribute("content", state.theme === "light" ? "#f6f8fb" : "#070a10");
      }

      const toggleBtn = document.getElementById("theme-toggle");
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", state.theme === "light" ? "true" : "false");
        toggleBtn.setAttribute(
          "aria-label",
          state.theme === "light" ? t("nav.themeAriaToDark") : t("nav.themeAriaToLight")
        );
      }

      if (typeof state.refreshCanvasTheme === "function") {
        state.refreshCanvasTheme();
      }

      if (announce) {
        showToast(state.theme === "light" ? t("toast.themeLight") : t("toast.themeDark"));
      }
    }

    function updateFilterCountersText() {
      const skillsStatus = document.getElementById("skills-status");
      if (skillsStatus) {
        skillsStatus.textContent =
          state.skillFilterActive === "all"
            ? t("skills.statusAll")
            : t("skills.statusFiltered").replace("{count}", String(state.skillFilterCount));
      }

      const projectsStatus = document.getElementById("projects-status");
      if (projectsStatus) {
        projectsStatus.textContent =
          state.projectFilterActive === "all"
            ? t("projects.statusAll")
            : t("projects.statusFiltered").replace("{count}", String(state.projectFilterCount));
      }
    }

    function applyLanguage(lang, announce) {
      state.lang = lang === "vi" ? "vi" : "en";
      document.documentElement.lang = state.lang;
      safeSetStorage(STORAGE_KEYS.lang, state.lang);

      if (pageType === "404") {
        document.title = t("meta.notFoundTitle");
      } else {
        document.title = t("meta.homeTitle");
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute("content", t("meta.homeDesc"));
        }
      }

      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const key = el.getAttribute("data-i18n");
        const translated = getNestedValue(I18N[state.lang], key);
        if (typeof translated === "string") {
          el.textContent = translated;
        }
      });

      document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
        const key = el.getAttribute("data-i18n-aria");
        const translated = getNestedValue(I18N[state.lang], key);
        if (typeof translated === "string") {
          el.setAttribute("aria-label", translated);
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        const key = el.getAttribute("data-i18n-placeholder");
        const translated = getNestedValue(I18N[state.lang], key);
        if (typeof translated === "string") {
          el.setAttribute("placeholder", translated);
        }
      });

      document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
        const key = el.getAttribute("data-i18n-alt");
        const translated = getNestedValue(I18N[state.lang], key);
        if (typeof translated === "string") {
          el.setAttribute("alt", translated);
        }
      });

      const langBtn = document.getElementById("lang-toggle");
      if (langBtn) {
        langBtn.querySelectorAll("[data-lang-opt]").forEach(function (opt) {
          const isMatch = opt.getAttribute("data-lang-opt") === state.lang;
          opt.classList.toggle("is-selected", isMatch);
        });
        langBtn.setAttribute("aria-label", t("nav.langAria"));
      }

      const themeBtn = document.getElementById("theme-toggle");
      if (themeBtn) {
        themeBtn.setAttribute(
          "aria-label",
          state.theme === "light" ? t("nav.themeAriaToDark") : t("nav.themeAriaToLight")
        );
      }

      const menuBtn = document.getElementById("mobile-menu-btn");
      if (menuBtn) {
        const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute(
          "aria-label",
          isExpanded ? t("nav.menuAriaClose") : t("nav.menuAriaOpen")
        );
      }

      updateFilterCountersText();

      if (typeof state.refreshConsoleLocale === "function") {
        state.refreshConsoleLocale();
      }
      if (typeof state.refreshModalLocale === "function") {
        state.refreshModalLocale();
      }

      if (announce) {
        showToast(t("toast.langChanged"));
      }
    }

    // Header toggles
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    const langToggleBtn = document.getElementById("lang-toggle");
    if (langToggleBtn) {
      langToggleBtn.addEventListener("click", function () {
        applyLanguage(state.lang === "en" ? "vi" : "en", true);
      });
    }

    // Copy buttons & Print CV button
    document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyToClipboard(CONTACT_INFO.email, t("toast.emailCopied"), t("toast.copyFailed"));
      });
    });

    document.querySelectorAll("[data-copy-phone]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyToClipboard(CONTACT_INFO.phone, t("toast.phoneCopied"), t("toast.copyFailed"));
      });
    });

    const heroPrintBtn = document.getElementById("hero-print-btn");
    if (heroPrintBtn) {
      heroPrintBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Platform-specific shortcut hint (Ctrl+K on Windows/Linux, ⌘K on macOS)
    const platformStr =
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      "";
    const isApplePlatform = /Mac|iPhone|iPad|iPod/i.test(platformStr);
    const shortcutLabel = isApplePlatform ? "⌘K" : "Ctrl+K";
    document.querySelectorAll(".kbd-shortcut-os").forEach(function (el) {
      el.textContent = shortcutLabel;
    });
    const cmdOpenBtn = document.getElementById("cmd-open-btn");
    if (cmdOpenBtn) {
      cmdOpenBtn.setAttribute("title", shortcutLabel);
    }

    // Subsystems initialization
    const mobileMenuCtrl = initMobileMenu(t);
    initScrollProgressAndSpy();
    initRevealObserver();
    initSpotlightAndTilt();

    if (pageType === "home") {
      state.refreshCanvasTheme = initHeroCanvas();
      state.refreshConsoleLocale = initAgentConsole(state, t);
      initFilters(state, updateFilterCountersText);
      const modalCtrl = initProjectModal(state);
      state.refreshModalLocale = modalCtrl.refreshLocale;
      initCommandPalette(state, t, applyTheme, applyLanguage, modalCtrl, mobileMenuCtrl);
    } else if (document.getElementById("hero-canvas")) {
      state.refreshCanvasTheme = initHeroCanvas();
    }

    // Apply initial persisted preferences
    applyTheme(state.theme, false);
    applyLanguage(state.lang, false);
  }

  function initMobileMenu(t) {
    const btn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) {
      return {
        isOpen: function () { return false; },
        contains: function () { return false; },
        close: function () {},
        getButton: function () { return null; }
      };
    }

    function setOpen(isOpen, restoreFocus) {
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      btn.setAttribute("aria-label", isOpen ? t("nav.menuAriaClose") : t("nav.menuAriaOpen"));
      drawer.hidden = !isOpen;
      if (!isOpen && restoreFocus) {
        btn.focus();
      }
    }

    btn.addEventListener("click", function () {
      const nextState = btn.getAttribute("aria-expanded") !== "true";
      setOpen(nextState, false);
    });

    drawer.querySelectorAll("a").forEach(function (item) {
      item.addEventListener("click", function () {
        setOpen(false, false);
      });
    });

    drawer.querySelectorAll("button:not(#mobile-cmd-btn)").forEach(function (item) {
      item.addEventListener("click", function () {
        setOpen(false, true);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false, true);
      }
    });

    document.addEventListener("click", function (event) {
      if (!drawer.hidden && !drawer.contains(event.target) && !btn.contains(event.target)) {
        setOpen(false, false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 960 && !drawer.hidden) {
        setOpen(false, false);
      }
    });

    return {
      isOpen: function () { return !drawer.hidden; },
      contains: function (node) { return drawer.contains(node); },
      close: function (restoreFocus) { setOpen(false, Boolean(restoreFocus)); },
      getButton: function () { return btn; }
    };
  }

  function initScrollProgressAndSpy() {
    const bar = document.getElementById("scroll-progress-bar");
    const desktopLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const mobileLinks = Array.from(document.querySelectorAll(".mobile-drawer__link"));
    const allNavLinks = desktopLinks.concat(mobileLinks);
    const sections = desktopLinks
      .map(function (link) {
        const id = link.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    let ticking = false;

    function updateScroll() {
      ticking = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (bar) {
        bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }

      if (sections.length > 0) {
        const scrollAnchor = window.scrollY + 140;
        let currentId = null;
        if (scrollAnchor >= sections[0].offsetTop) {
          for (let i = 0; i < sections.length; i += 1) {
            if (sections[i].offsetTop <= scrollAnchor) {
              currentId = sections[i].id;
            }
          }
        }
        allNavLinks.forEach(function (link) {
          const isMatch = currentId !== null && link.getAttribute("href") === "#" + currentId;
          link.classList.toggle("is-active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );

    updateScroll();
  }

  function initRevealObserver() {
    const items = document.querySelectorAll("[data-reveal]");
    if (items.length === 0) {
      return;
    }

    if (REDUCED_MOTION_QUERY.matches || typeof window.IntersectionObserver !== "function") {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initSpotlightAndTilt() {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer || REDUCED_MOTION_QUERY.matches) {
      return;
    }

    document.body.classList.add("has-pointer");

    let pointerRaf = null;
    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.3;

    document.addEventListener(
      "pointermove",
      function (event) {
        mx = event.clientX;
        my = event.clientY;
        if (!pointerRaf) {
          pointerRaf = window.requestAnimationFrame(function () {
            pointerRaf = null;
            document.documentElement.style.setProperty("--mx", mx + "px");
            document.documentElement.style.setProperty("--my", my + "px");
          });
        }
      },
      { passive: true }
    );

    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        if (REDUCED_MOTION_QUERY.matches) {
          return;
        }
        const rect = card.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
          return;
        }
        const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
        const yRatio = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateY = (xRatio * 6).toFixed(2);
        const rotateX = (-yRatio * 6).toFixed(2);
        card.style.transform =
          "perspective(900px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-2px)";
      });

      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  function initHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) {
      return function () {};
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return function () {};
    }

    const hostSection = canvas.parentElement;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let packets = [];
    let rafId = null;
    let isHeroVisible = true;
    let pointer = { x: -9999, y: -9999, active: false };
    let palette = readPalette();

    function readPalette() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return isLight
        ? {
            node: "rgba(6, 95, 70, 0.48)",
            nodeAccent: "rgba(11, 93, 116, 0.72)",
            lineRgb: "6, 95, 70",
            packet: "#0b5d74"
          }
        : {
            node: "rgba(52, 211, 153, 0.52)",
            nodeAccent: "rgba(34, 211, 238, 0.78)",
            lineRgb: "52, 211, 153",
            packet: "#22d3ee"
          };
    }

    function populateNodes() {
      const targetCount = width < 640 ? 28 : width < 1024 ? 42 : 56;
      nodes = [];
      packets = [];
      for (let i = 0; i < targetCount; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius: i % 5 === 0 ? 2.6 : 1.7,
          accent: i % 5 === 0
        });
      }
      for (let j = 0; j < 6; j += 1) {
        packets.push({
          a: Math.floor(Math.random() * targetCount),
          b: Math.floor(Math.random() * targetCount),
          progress: Math.random()
        });
      }
    }

    function resizeCanvas() {
      const rect = hostSection.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populateNodes();
      renderFrame(false);
    }

    function renderFrame(shouldStep) {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 110 : 145;

      if (shouldStep) {
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 4 && distSq < 16000) {
              const force = 0.018 * (1 - distSq / 16000);
              n.vx += (dx / Math.sqrt(distSq)) * force;
              n.vy += (dy / Math.sqrt(distSq)) * force;
            }
          }

          n.vx = Math.max(-0.8, Math.min(0.8, n.vx * 0.996));
          n.vy = Math.max(-0.8, Math.min(0.8, n.vy * 0.996));
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) {
            n.vx *= -1;
            n.x = Math.max(0, Math.min(width, n.x));
          }
          if (n.y < 0 || n.y > height) {
            n.vy *= -1;
            n.y = Math.max(0, Math.min(height, n.y));
          }
        }
      }

      // Draw proximity links
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = ((1 - dist / maxDist) * 0.28).toFixed(3);
            ctx.strokeStyle = "rgba(" + palette.lineRgb + "," + alpha + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw animated CAN-bus / neural telemetry packets
      for (let p = 0; p < packets.length; p += 1) {
        const pkt = packets[p];
        const na = nodes[pkt.a];
        const nb = nodes[pkt.b];
        if (!na || !nb) {
          continue;
        }
        const dist = Math.hypot(na.x - nb.x, na.y - nb.y);
        if (dist < maxDist * 1.35) {
          const px = na.x + (nb.x - na.x) * pkt.progress;
          const py = na.y + (nb.y - na.y) * pkt.progress;
          ctx.fillStyle = palette.packet;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        if (shouldStep) {
          pkt.progress += 0.014;
          if (pkt.progress >= 1 || dist >= maxDist * 1.45) {
            pkt.a = Math.floor(Math.random() * nodes.length);
            pkt.b = Math.floor(Math.random() * nodes.length);
            pkt.progress = 0;
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        ctx.fillStyle = n.accent ? palette.nodeAccent : palette.node;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (REDUCED_MOTION_QUERY.matches || document.hidden || !isHeroVisible) {
        rafId = null;
        return;
      }
      renderFrame(true);
      rafId = window.requestAnimationFrame(loop);
    }

    function syncLoop() {
      if (REDUCED_MOTION_QUERY.matches || document.hidden || !isHeroVisible) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        renderFrame(false);
        return;
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    if (hostSection) {
      hostSection.addEventListener(
        "pointermove",
        function (event) {
          const rect = hostSection.getBoundingClientRect();
          pointer.x = event.clientX - rect.left;
          pointer.y = event.clientY - rect.top;
          pointer.active = true;
        },
        { passive: true }
      );
      hostSection.addEventListener("pointerleave", function () {
        pointer.active = false;
      });
    }

    if (typeof window.IntersectionObserver === "function" && hostSection) {
      const heroObserver = new IntersectionObserver(
        function (entries) {
          isHeroVisible = entries[0] ? entries[0].isIntersecting : true;
          syncLoop();
        },
        { threshold: 0.02 }
      );
      heroObserver.observe(hostSection);
    }

    document.addEventListener("visibilitychange", syncLoop);
    if (typeof REDUCED_MOTION_QUERY.addEventListener === "function") {
      REDUCED_MOTION_QUERY.addEventListener("change", syncLoop);
    }

    let resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeCanvas, 120);
    });

    resizeCanvas();
    syncLoop();

    return function refreshTheme() {
      palette = readPalette();
      renderFrame(false);
    };
  }

  function initAgentConsole(state, t) {
    const streamNameEl = document.getElementById("console-stream-name");
    const metricV1El = document.getElementById("metric-v1");
    const metricV2El = document.getElementById("metric-v2");
    const metricV3El = document.getElementById("metric-v3");
    const logListEl = document.getElementById("console-log");
    const idleCueEl = document.getElementById("console-idle-cue");
    const announcerEl = document.getElementById("console-live-announcer");
    const progressEl = document.getElementById("console-progress-fill");
    const stepCounterEl = document.getElementById("console-step-counter");
    const playBtn = document.getElementById("console-play-btn");
    const stepBtn = document.getElementById("console-step-btn");
    const restartBtn = document.getElementById("console-restart-btn");
    const liveBadgeEl = document.getElementById("console-live-badge");
    const liveTextEl = document.getElementById("console-live-text");
    const panelEl = document.getElementById("console-panel");
    const tabs = Array.from(document.querySelectorAll(".console-tab"));

    if (!logListEl || tabs.length === 0) {
      return function () {};
    }

    const consoleState = {
      scenario: "ut",
      visibleCount: REDUCED_MOTION_QUERY.matches ? 5 : 1,
      isPlaying: false,
      timerId: null,
      renderedKey: "",
      renderedCount: 0
    };

    function resetLogDOM() {
      logListEl.textContent = "";
      consoleState.renderedKey = "";
      consoleState.renderedCount = 0;
    }

    function createTraceLineEl(entry, immediatelyVisible) {
      const li = document.createElement("li");
      li.className = immediatelyVisible ? "trace-line is-visible" : "trace-line";

      const timeSpan = document.createElement("span");
      timeSpan.className = "trace-time mono";
      timeSpan.textContent = entry.time;

      const tagSpan = document.createElement("span");
      tagSpan.className = "trace-tag mono tag--" + entry.tone;
      tagSpan.textContent = entry.tag;

      const msgSpan = document.createElement("span");
      msgSpan.className = "trace-msg";
      msgSpan.textContent = entry.msg;

      li.append(timeSpan, tagSpan, msgSpan);
      return li;
    }

    function renderConsole(announceManual) {
      const scenario = AGENT_SCENARIOS[consoleState.scenario];
      const steps = scenario.steps[state.lang] || scenario.steps.en;
      const isReduced = REDUCED_MOTION_QUERY.matches;
      if (isReduced) {
        consoleState.visibleCount = steps.length;
        consoleState.isPlaying = false;
      }

      const count = Math.max(1, Math.min(steps.length, consoleState.visibleCount));
      const activeStep = steps[count - 1];
      const currentKey = consoleState.scenario + ":" + state.lang;

      if (streamNameEl) streamNameEl.textContent = scenario.streamName;
      if (metricV1El) metricV1El.textContent = scenario.target;
      if (metricV2El) metricV2El.textContent = scenario.engine;
      if (metricV3El) metricV3El.textContent = activeStep.status;
      if (stepCounterEl) stepCounterEl.textContent = count + " / " + steps.length;
      if (progressEl) progressEl.style.width = Math.round((count / steps.length) * 100) + "%";
      if (idleCueEl) {
        idleCueEl.hidden = consoleState.isPlaying || count > 1 || isReduced;
      }

      tabs.forEach(function (tab) {
        const active = tab.getAttribute("data-scenario") === consoleState.scenario;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active && panelEl) {
          panelEl.setAttribute("aria-labelledby", tab.id);
        }
      });

      if (playBtn) {
        playBtn.disabled = isReduced;
        playBtn.setAttribute("data-playing", consoleState.isPlaying ? "true" : "false");
        playBtn.setAttribute(
          "aria-label",
          consoleState.isPlaying ? t("console.pauseAria") : t("console.playAria")
        );
      }

      if (stepBtn) {
        stepBtn.disabled = isReduced || count >= steps.length;
      }

      if (liveBadgeEl && liveTextEl) {
        liveBadgeEl.setAttribute("data-state", consoleState.isPlaying ? "playing" : "paused");
        liveTextEl.textContent = consoleState.isPlaying ? t("console.live") : t("console.paused");
      }

      const canAppendIncremental =
        currentKey === consoleState.renderedKey &&
        consoleState.renderedCount > 0 &&
        count > consoleState.renderedCount &&
        logListEl.children.length === consoleState.renderedCount;

      if (canAppendIncremental) {
        const newlyAdded = [];
        for (let i = consoleState.renderedCount; i < count; i += 1) {
          const li = createTraceLineEl(steps[i], isReduced);
          logListEl.appendChild(li);
          if (!isReduced) {
            newlyAdded.push(li);
          }
        }
        if (newlyAdded.length > 0) {
          window.requestAnimationFrame(function () {
            newlyAdded.forEach(function (li) {
              li.classList.add("is-visible");
            });
          });
        }
      } else if (
        currentKey !== consoleState.renderedKey ||
        count !== consoleState.renderedCount ||
        logListEl.children.length !== count
      ) {
        logListEl.textContent = "";
        for (let i = 0; i < count; i += 1) {
          const li = createTraceLineEl(steps[i], true);
          logListEl.appendChild(li);
        }
      }

      consoleState.renderedKey = currentKey;
      consoleState.renderedCount = count;

      if (announceManual && announcerEl) {
        announcerEl.textContent = activeStep.status + ": " + activeStep.msg;
      }
    }

    function stopTimer() {
      if (consoleState.timerId !== null) {
        window.clearInterval(consoleState.timerId);
        consoleState.timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (!consoleState.isPlaying || REDUCED_MOTION_QUERY.matches) {
        return;
      }
      consoleState.timerId = window.setInterval(function () {
        const steps = AGENT_SCENARIOS[consoleState.scenario].steps.en;
        if (consoleState.visibleCount >= steps.length) {
          consoleState.isPlaying = false;
          stopTimer();
          renderConsole(false);
          return;
        }
        consoleState.visibleCount += 1;
        if (consoleState.visibleCount >= steps.length) {
          consoleState.isPlaying = false;
          stopTimer();
        }
        renderConsole(false);
      }, 1450);
    }

    function handleReducedMotionChange() {
      if (REDUCED_MOTION_QUERY.matches) {
        const steps = AGENT_SCENARIOS[consoleState.scenario].steps.en;
        consoleState.isPlaying = false;
        stopTimer();
        consoleState.visibleCount = steps.length;
        resetLogDOM();
      }
      renderConsole(false);
    }

    if (typeof REDUCED_MOTION_QUERY.addEventListener === "function") {
      REDUCED_MOTION_QUERY.addEventListener("change", handleReducedMotionChange);
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        const nextScenario = tab.getAttribute("data-scenario") || "ut";
        consoleState.scenario = nextScenario;
        consoleState.isPlaying = false;
        stopTimer();
        consoleState.visibleCount = REDUCED_MOTION_QUERY.matches ? 5 : 1;
        resetLogDOM();
        renderConsole(true);
      });

      tab.addEventListener("keydown", function (event) {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          tabs[nextIndex].click();
        }
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (REDUCED_MOTION_QUERY.matches) {
          const steps = AGENT_SCENARIOS[consoleState.scenario].steps.en;
          consoleState.isPlaying = false;
          stopTimer();
          consoleState.visibleCount = steps.length;
          resetLogDOM();
          renderConsole(false);
          if (announcerEl) announcerEl.textContent = t("console.reducedNotice");
          showToast(t("console.reducedNotice"));
          return;
        }

        const steps = AGENT_SCENARIOS[consoleState.scenario].steps.en;
        if (!consoleState.isPlaying && consoleState.visibleCount >= steps.length) {
          consoleState.visibleCount = 1;
          resetLogDOM();
        }
        consoleState.isPlaying = !consoleState.isPlaying;
        renderConsole(true);
        if (consoleState.isPlaying) {
          startTimer();
        } else {
          stopTimer();
        }
      });
    }

    if (stepBtn) {
      stepBtn.addEventListener("click", function () {
        const steps = AGENT_SCENARIOS[consoleState.scenario].steps.en;
        consoleState.isPlaying = false;
        stopTimer();
        if (consoleState.visibleCount < steps.length) {
          consoleState.visibleCount += 1;
        }
        renderConsole(true);
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        const steps = AGENT_SCENARIOS[consoleState.scenario].steps.en;
        consoleState.isPlaying = false;
        stopTimer();
        consoleState.visibleCount = REDUCED_MOTION_QUERY.matches ? steps.length : 1;
        resetLogDOM();
        renderConsole(true);
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopTimer();
      } else if (consoleState.isPlaying) {
        startTimer();
      }
    });

    renderConsole(false);

    return function refreshLocale() {
      renderConsole(false);
    };
  }

  function initFilters(state, updateFilterCountersText) {
    function bindGroup(btnSelector, itemSelector, attrName, onMatchChange) {
      const buttons = Array.from(document.querySelectorAll(btnSelector));
      const items = Array.from(document.querySelectorAll(itemSelector));
      if (buttons.length === 0 || items.length === 0) {
        return;
      }

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const filter = btn.getAttribute(attrName.btnAttr) || "all";
          buttons.forEach(function (b) {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });

          let visibleCount = 0;
          items.forEach(function (item) {
            const val = item.getAttribute(attrName.itemAttr);
            const show = filter === "all" || val === filter;
            item.hidden = !show;
            if (show) {
              item.classList.add("is-visible");
              visibleCount += 1;
            }
          });

          if (typeof onMatchChange === "function") {
            onMatchChange(filter, visibleCount);
          }
        });
      });
    }

    bindGroup(
      "[data-exp-filter]",
      ".timeline-item",
      { btnAttr: "data-exp-filter", itemAttr: "data-exp-group" },
      null
    );

    bindGroup(
      "[data-skill-filter]",
      ".skill-card",
      { btnAttr: "data-skill-filter", itemAttr: "data-skill-cat" },
      function (filter, count) {
        state.skillFilterActive = filter;
        state.skillFilterCount = count;
        updateFilterCountersText();
      }
    );

    bindGroup(
      "[data-project-filter]",
      ".project-card",
      { btnAttr: "data-project-filter", itemAttr: "data-project-cat" },
      function (filter, count) {
        state.projectFilterActive = filter;
        state.projectFilterCount = count;
        updateFilterCountersText();
      }
    );
  }

  function initProjectModal(state) {
    const backdrop = document.getElementById("project-modal");
    const dialog = backdrop ? backdrop.querySelector(".modal-dialog") : null;
    const closeBtn = document.getElementById("modal-close-btn");
    const dismissBtn = document.getElementById("modal-dismiss-btn");
    const yearEl = document.getElementById("modal-year");
    const roleEl = document.getElementById("modal-role");
    const titleEl = document.getElementById("modal-title");
    const summaryEl = document.getElementById("modal-summary");
    const bulletsEl = document.getElementById("modal-bullets");
    const tagsEl = document.getElementById("modal-tags");
    const repoEl = document.getElementById("modal-repo-link");

    if (!backdrop || !dialog) {
      return {
        refreshLocale: function () {},
        open: function () {},
        close: function () {},
        isOpen: function () { return false; }
      };
    }

    let lastTriggerEl = null;

    function renderModalContent() {
      if (!state.activeProjectId || !PROJECT_DETAILS[state.activeProjectId]) {
        return;
      }
      const data = PROJECT_DETAILS[state.activeProjectId];
      const localized = data[state.lang] || data.en;

      if (yearEl) yearEl.textContent = data.year;
      if (roleEl) roleEl.textContent = localized.role;
      if (titleEl) titleEl.textContent = data.title;
      if (summaryEl) summaryEl.textContent = localized.summary;
      if (repoEl) repoEl.setAttribute("href", data.repo);

      if (bulletsEl) {
        bulletsEl.textContent = "";
        localized.bullets.forEach(function (text) {
          const li = document.createElement("li");
          li.textContent = text;
          bulletsEl.appendChild(li);
        });
      }

      if (tagsEl) {
        tagsEl.textContent = "";
        data.tags.forEach(function (tag) {
          const chip = document.createElement("span");
          chip.className = "chip mono";
          chip.textContent = tag;
          tagsEl.appendChild(chip);
        });
      }
    }

    function openModal(projectId, triggerEl) {
      if (!PROJECT_DETAILS[projectId]) {
        return;
      }
      state.activeProjectId = projectId;
      lastTriggerEl = triggerEl || document.activeElement;
      renderModalContent();
      backdrop.hidden = false;
      syncBodyScrollLock();
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeModal(options) {
      if (backdrop.hidden) {
        return;
      }
      const shouldRestore = !options || options.restoreFocus !== false;
      backdrop.hidden = true;
      state.activeProjectId = null;
      syncBodyScrollLock();
      if (shouldRestore && lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
      lastTriggerEl = null;
    }

    document.querySelectorAll(".project-card").forEach(function (card) {
      const projectId = card.getAttribute("data-project-id");
      card.addEventListener("click", function (event) {
        if (event.target.closest("a.repo-link")) {
          return;
        }
        const detailBtn = card.querySelector("[data-open-project]");
        openModal(projectId, detailBtn || card);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeModal({ restoreFocus: true });
      });
    }
    if (dismissBtn) {
      dismissBtn.addEventListener("click", function () {
        closeModal({ restoreFocus: true });
      });
    }

    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) {
        closeModal({ restoreFocus: true });
      }
    });

    document.addEventListener("keydown", function (event) {
      if (backdrop.hidden) {
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal({ restoreFocus: true });
        return;
      }
      trapFocus(dialog, event);
    });

    return {
      refreshLocale: renderModalContent,
      open: openModal,
      close: closeModal,
      isOpen: function () { return !backdrop.hidden; },
      getRestoreTarget: function () { return lastTriggerEl; }
    };
  }

  function initCommandPalette(state, t, applyTheme, applyLanguage, modalCtrl, mobileMenuCtrl) {
    const backdrop = document.getElementById("cmd-palette");
    const dialog = backdrop ? backdrop.querySelector(".cmd-dialog") : null;
    const input = document.getElementById("cmd-input");
    const list = document.getElementById("cmd-list");
    const closeBtn = document.getElementById("cmd-close-btn");
    const openBtns = [
      document.getElementById("cmd-open-btn"),
      document.getElementById("mobile-cmd-btn"),
      document.getElementById("footer-cmd-btn")
    ].filter(Boolean);

    if (!backdrop || !dialog || !input || !list) {
      return;
    }

    function isElementFocusableVisible(el) {
      return Boolean(el && !el.hidden && !el.disabled && el.offsetParent !== null && !el.closest("[hidden]"));
    }

    let selectedIndex = 0;
    let lastFocusedEl = null;
    let filteredCommands = [];

    function jumpToSection(sectionSelector, headingSelector) {
      const section = document.querySelector(sectionSelector);
      if (section) {
        section.scrollIntoView({ behavior: REDUCED_MOTION_QUERY.matches ? "auto" : "smooth" });
      }
      const heading = document.querySelector(headingSelector || sectionSelector);
      if (heading && typeof heading.focus === "function") {
        heading.focus({ preventScroll: true });
      }
    }

    function buildCommands() {
      const isVi = state.lang === "vi";
      const groups = t("cmd.groups");

      const base = [
        {
          id: "nav-about",
          label: isVi ? "Đi tới: Giới thiệu & Trụ cột" : "Jump to: About & Pillars",
          meta: groups.nav,
          managesFocus: true,
          run: function () { jumpToSection("#about", "#about-heading"); }
        },
        {
          id: "nav-exp",
          label: isVi ? "Đi tới: Kinh nghiệm & Học vấn" : "Jump to: Experience & Education",
          meta: groups.nav,
          managesFocus: true,
          run: function () { jumpToSection("#experience", "#experience-heading"); }
        },
        {
          id: "nav-skills",
          label: isVi ? "Đi tới: Kỹ năng & Công nghệ" : "Jump to: Skills Matrix",
          meta: groups.nav,
          managesFocus: true,
          run: function () { jumpToSection("#skills", "#skills-heading"); }
        },
        {
          id: "nav-projects",
          label: isVi ? "Đi tới: Hệ thống & Dự án" : "Jump to: Systems & Projects",
          meta: groups.nav,
          managesFocus: true,
          run: function () { jumpToSection("#projects", "#projects-heading"); }
        },
        {
          id: "nav-honors",
          label: isVi ? "Đi tới: Vinh danh & Cộng đồng" : "Jump to: Honors & Community",
          meta: groups.nav,
          managesFocus: true,
          run: function () { jumpToSection("#honors", "#honors-heading"); }
        },
        {
          id: "nav-contact",
          label: isVi ? "Đi tới: Liên hệ trực tiếp" : "Jump to: Contact",
          meta: groups.nav,
          managesFocus: true,
          run: function () { jumpToSection("#contact", "#contact-heading"); }
        },
        {
          id: "act-lang",
          label: isVi ? "Chuyển ngôn ngữ sang English (EN)" : "Switch language to Tiếng Việt (VI)",
          meta: groups.action,
          managesFocus: false,
          run: function () { applyLanguage(state.lang === "en" ? "vi" : "en", true); }
        },
        {
          id: "act-theme",
          label: isVi
            ? state.theme === "dark" ? "Đổi giao diện Sáng" : "Đổi giao diện Tối"
            : state.theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
          meta: groups.action,
          managesFocus: false,
          run: function () { applyTheme(state.theme === "dark" ? "light" : "dark", true); }
        },
        {
          id: "act-email",
          label: (isVi ? "Sao chép Email: " : "Copy Email: ") + CONTACT_INFO.email,
          meta: groups.action,
          managesFocus: false,
          run: function () { copyToClipboard(CONTACT_INFO.email, t("toast.emailCopied"), t("toast.copyFailed")); }
        },
        {
          id: "act-phone",
          label: (isVi ? "Sao chép SĐT: " : "Copy Phone: ") + CONTACT_INFO.phone,
          meta: groups.action,
          managesFocus: false,
          run: function () { copyToClipboard(CONTACT_INFO.phone, t("toast.phoneCopied"), t("toast.copyFailed")); }
        },
        {
          id: "act-print",
          label: isVi ? "In hoặc xuất CV (PDF)" : "Print / Export CV",
          meta: groups.action,
          managesFocus: false,
          run: function () { window.setTimeout(function () { window.print(); }, 80); }
        },
        {
          id: "act-github",
          label: isVi ? "Mở hồ sơ GitHub (@quang1409thanh)" : "Open GitHub (@quang1409thanh)",
          meta: groups.action,
          managesFocus: false,
          run: function () { window.open(CONTACT_INFO.github, "_blank", "noopener,noreferrer"); }
        }
      ];

      Object.keys(PROJECT_DETAILS).forEach(function (projectId) {
        const proj = PROJECT_DETAILS[projectId];
        base.push({
          id: "proj-" + projectId,
          label: (isVi ? "Xem dự án: " : "Inspect Project: ") + proj.title + " (" + proj.year + ")",
          meta: groups.project,
          managesFocus: true,
          run: function () {
            const cardBtn = document.querySelector('[data-open-project="' + projectId + '"]');
            const fallbackTrigger = isElementFocusableVisible(lastFocusedEl)
              ? lastFocusedEl
              : document.getElementById("cmd-open-btn");
            const returnTarget = isElementFocusableVisible(cardBtn) ? cardBtn : fallbackTrigger;
            modalCtrl.open(projectId, returnTarget);
          }
        });
      });

      return base;
    }

    function getFilteredCommands() {
      const q = input.value.trim().toLowerCase();
      const all = buildCommands();
      if (!q) {
        return all;
      }
      return all.filter(function (cmd) {
        return cmd.label.toLowerCase().includes(q) || cmd.meta.toLowerCase().includes(q);
      });
    }

    function syncActiveOption() {
      const optionEls = Array.from(list.querySelectorAll('[role="option"]'));
      if (optionEls.length === 0 || selectedIndex < 0 || selectedIndex >= optionEls.length) {
        input.setAttribute("aria-activedescendant", "");
        return;
      }

      optionEls.forEach(function (opt, idx) {
        const isSelected = idx === selectedIndex;
        opt.classList.toggle("is-selected", isSelected);
        opt.setAttribute("aria-selected", isSelected ? "true" : "false");
      });

      const activeEl = optionEls[selectedIndex];
      input.setAttribute("aria-activedescendant", activeEl.id);
      activeEl.scrollIntoView({ block: "nearest" });
    }

    function renderList() {
      filteredCommands = getFilteredCommands();
      list.textContent = "";

      if (filteredCommands.length === 0) {
        const empty = document.createElement("li");
        empty.className = "cmd-empty";
        empty.textContent = t("cmd.empty");
        list.appendChild(empty);
        selectedIndex = -1;
        input.setAttribute("aria-activedescendant", "");
        return;
      }

      if (selectedIndex < 0 || selectedIndex >= filteredCommands.length) {
        selectedIndex = 0;
      }

      filteredCommands.forEach(function (cmd, idx) {
        const li = document.createElement("li");
        li.id = "cmd-opt-" + idx;
        li.className = "cmd-item" + (idx === selectedIndex ? " is-selected" : "");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", idx === selectedIndex ? "true" : "false");

        const titleSpan = document.createElement("span");
        titleSpan.className = "cmd-item__title";
        titleSpan.textContent = cmd.label;

        const metaSpan = document.createElement("span");
        metaSpan.className = "cmd-item__meta";
        metaSpan.textContent = cmd.meta;

        li.append(titleSpan, metaSpan);
        li.addEventListener("mouseenter", function () {
          selectedIndex = idx;
          syncActiveOption();
        });
        li.addEventListener("click", function () {
          executeCommand(cmd);
        });
        list.appendChild(li);
      });

      syncActiveOption();
    }

    function executeCommand(cmd) {
      closePalette(!cmd.managesFocus);
      cmd.run();
    }

    function openPalette() {
      const rawActive = document.activeElement;
      if (modalCtrl && modalCtrl.isOpen()) {
        const modalOpener = modalCtrl.getRestoreTarget();
        modalCtrl.close({ restoreFocus: false });
        lastFocusedEl = isElementFocusableVisible(modalOpener)
          ? modalOpener
          : document.getElementById("cmd-open-btn");
      } else if (mobileMenuCtrl && mobileMenuCtrl.isOpen()) {
        lastFocusedEl = mobileMenuCtrl.getButton();
      } else {
        lastFocusedEl = isElementFocusableVisible(rawActive)
          ? rawActive
          : document.getElementById("cmd-open-btn");
      }
      if (mobileMenuCtrl && mobileMenuCtrl.isOpen()) {
        mobileMenuCtrl.close(false);
      }

      input.value = "";
      selectedIndex = 0;
      backdrop.hidden = false;
      input.setAttribute("aria-expanded", "true");
      syncBodyScrollLock();
      renderList();
      input.focus();
    }

    function closePalette(restoreFocus) {
      if (backdrop.hidden) {
        return;
      }
      backdrop.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.setAttribute("aria-activedescendant", "");
      syncBodyScrollLock();
      if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    openBtns.forEach(function (btn) {
      btn.addEventListener("click", openPalette);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closePalette(true);
      });
    }

    input.addEventListener("input", function () {
      selectedIndex = 0;
      renderList();
    });

    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) {
        closePalette(true);
      }
    });

    document.addEventListener("keydown", function (event) {
      const isCmdShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (isCmdShortcut) {
        event.preventDefault();
        if (backdrop.hidden) {
          openPalette();
        } else {
          closePalette(true);
        }
        return;
      }

      if (backdrop.hidden) {
        return;
      }

      if (event.isComposing || event.keyCode === 229) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closePalette(true);
        return;
      }

      if (event.key === "ArrowDown" && filteredCommands.length > 0) {
        event.preventDefault();
        selectedIndex = (selectedIndex + 1) % filteredCommands.length;
        syncActiveOption();
        return;
      }

      if (event.key === "ArrowUp" && filteredCommands.length > 0) {
        event.preventDefault();
        selectedIndex = (selectedIndex - 1 + filteredCommands.length) % filteredCommands.length;
        syncActiveOption();
        return;
      }

      if (event.key === "Enter" && document.activeElement === input && filteredCommands.length > 0 && selectedIndex >= 0) {
        event.preventDefault();
        executeCommand(filteredCommands[selectedIndex]);
        return;
      }

      trapFocus(dialog, event);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolio);
  } else {
    initPortfolio();
  }
})();
