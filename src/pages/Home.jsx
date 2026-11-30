import "/src/style/pages/home.css";
import { useEffect, useState, useRef, useCallback } from "react";
import Modal from "../components/modal/modal";
import ProjectCard from "../components/project/ProjectCard";
import { projects, categories } from "../data/projects";
import { hero, profileLead, experiences } from "../data/profile";
import { aiWorkflow, aiWorkflowLead } from "../data/aiWorkflow";
import { problemCases, problemSolvingLead } from "../data/problemSolving";

const problemSteps = [
  { key: "found", label: "발견" },
  { key: "cause", label: "원인" },
  { key: "solution", label: "해결" },
  { key: "result", label: "결과" },
];

function Home() {
  const [selectedItem, setSelectedItem] = useState(null);
  const closeModal = useCallback(() => setSelectedItem(null), []);

  const [activeFilter, setActiveFilter] = useState("all");

  const tabRefs = useRef({});
  const projectSectionRef = useRef(null);
  const [sliderStyle, setSliderStyle] = useState({});

  useEffect(() => {
    const updateSliderPosition = () => {
      const activeTabElement = tabRefs.current[activeFilter];
      if (activeTabElement) {
        const { offsetLeft, offsetWidth } = activeTabElement;
        setSliderStyle({
          left: `${offsetLeft}px`,
          width: `${offsetWidth}px`,
        });
      }
    };

    updateSliderPosition();

    window.addEventListener("resize", updateSliderPosition);
    return () => window.removeEventListener("resize", updateSliderPosition);
  }, [activeFilter]);

  const prevActiveFilterRef = useRef(activeFilter);
  useEffect(() => {
    if (
      prevActiveFilterRef.current !== activeFilter &&
      projectSectionRef.current
    ) {
      projectSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      prevActiveFilterRef.current = activeFilter;
    }
  }, [activeFilter]);

  // 히어로: 마우스를 따라 움직이는 빛
  const heroRef = useRef(null);
  const heroLightRef = useRef(null);
  useEffect(() => {
    const heroEl = heroRef.current;
    const light = heroLightRef.current;
    const canHover = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!heroEl || !light || !canHover || reduceMotion) return;

    let frame = null;
    const handleMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const rect = heroEl.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
        light.style.transform = `translate(${x}px, ${y}px)`;
        frame = null;
      });
    };
    const handleLeave = () => {
      light.style.transform = "translate(0, 0)";
    };

    heroEl.addEventListener("pointermove", handleMove);
    heroEl.addEventListener("pointerleave", handleLeave);
    return () => {
      heroEl.removeEventListener("pointermove", handleMove);
      heroEl.removeEventListener("pointerleave", handleLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const skillCards = document.querySelectorAll(".skill .cardList .card_item");

    const projectCards = document.querySelectorAll(
      ".project_grid .project_card"
    );

    const profileItems = document.querySelectorAll(".profile_info_item");
    const profileIntro = document.querySelector(".profile_intro");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0 }
    );

    const projectObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
            projectObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -50px 0px" }
    );

    skillCards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 0.15}s`;
      observer.observe(card);
    });

    projectCards.forEach((card, index) => {
      const row = Math.floor(index / 3);
      card.style.transitionDelay = `${row * 0.1}s`;
      projectObserver.observe(card);
    });

    profileItems.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.1}s`;
      observer.observe(item);
    });

    if (profileIntro) {
      profileIntro.style.transitionDelay = `${profileItems.length * 0.1}s`;
      observer.observe(profileIntro);
    }

    return () => {
      observer.disconnect();
      projectObserver.disconnect();
    };
  }, [activeFilter]);


  return (
    <div className="main">
      <section ref={heroRef} className="c_section hero">
        <div className="hero_sun" aria-hidden="true">
          <div ref={heroLightRef} className="hero_sun_light"></div>
        </div>
        <div className="c_inner">
          <div className="textWrap">
            <h1 className="heroTitle" aria-label={hero.title}>
              {/* 흐릿한 글자가 한 글자씩 선명해지는 효과 */}
              {[...hero.title].map((char, i) => (
                <span
                  key={i}
                  className="hero_char"
                  style={{ "--i": i }}
                  aria-hidden="true"
                >
                  {char}
                </span>
              ))}
            </h1>
            <p className="subText">
              {hero.lines[0]} <span className="block"></span>
              {hero.lines[1]}
            </p>
          </div>
          <div className="hero_scroll_indicator">
            <div className="scroll_icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffffa4"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-chevrons-down-icon lucide-chevrons-down"
                aria-hidden="true"
              >
                <path d="m7 6 5 5 5-5" />
                <path d="m7 13 5 5 5-5" />
              </svg>
            </div>
            <span className="scroll_text">scroll</span>
          </div>
        </div>
      </section>
      <section className="c_section skill">
        <div className="c_inner profile">
          <div className="left">
            <h2 className="sectionTitle">Profile</h2>
            <p className="subText">
              {profileLead[0]}
              <span className="block">{profileLead[1]}</span>
              {profileLead[2]}
            </p>
          </div>
          <div className="right">
            <div className="profile_container">
              <ul className="profile_info_list">
                <li className="profile_info_item">
                  <h3 className="info_title">이름</h3>
                  <p className="text">권효선</p>
                </li>
                <li className="profile_info_item">
                  <h3 className="info_title">이메일</h3>
                  <p className="text">sunblisher@gmail.com</p>
                </li>
                <li className="profile_info_item">
                  <h3 className="info_title">교육이력</h3>
                  <div className="date_wrap">
                    <p className="date">2013.03 - 2016.02</p>
                    <p className="text">세그루패션디자인고등학교 졸업</p>
                  </div>
                  <div className="date_wrap">
                    <p className="date">2023.03 - 2023.04</p>
                    <p className="text">
                      웹퍼블리셔 기초 교육과정 (하이미디어컴퓨터학원)
                    </p>
                  </div>
                  <div className="date_wrap">
                    <p className="date">2023.07 - 2023.11</p>
                    <p className="text">
                      웹&앱 디자인 퍼블리셔 교육과정 (이젠아카데미 DX교육센터)
                    </p>
                  </div>
                </li>
                <li className="profile_info_item">
                  <h3 className="info_title">자격증</h3>
                  <div className="date_wrap">
                    <p className="date">2015.07</p>
                    <p className="text">컴퓨터그래픽스운용기능사</p>
                  </div>
                  <div className="date_wrap">
                    <p className="date">2015.08</p>
                    <p className="text">정보기술자격 (ITQ)인증시험</p>
                  </div>
                </li>
                <li className="profile_info_item experience">
                  <h3 className="info_title">경력사항</h3>
                  {experiences.map((exp) => (
                    <div key={exp.company} className="date_wrap">
                      <p className="date">{exp.date}</p>
                      <p className="text">
                        {exp.company}
                        <span className="work">{exp.work}</span>
                      </p>
                    </div>
                  ))}
                </li>
              </ul>
              <div className="profile_intro profile_info_item">
                <h4 className="info_title">자기소개</h4>
                <p className="text">
                  저는 사용자의 행동을 이해하고 그 경험을 시각적으로 풀어내는
                  UI/UX 디자이너이자 웹 퍼블리셔 권효선입니다. 단순히 예쁜
                  화면을 만드는 것이 아니라, 논리적인 구조와 명확한 정보 전달을
                  통해 사용자가 '생각하지 않아도 자연스럽게 이해할 수 있는
                  인터페이스'를 구현하는 데 집중합니다. 약 6년간 웹디자인을 통해
                  비주얼 스토리텔링과 브랜드 이해력을 쌓았고, 이후 UI/UX
                  디자인과 퍼블리싱을 병행하며 구조적 UI 구현과 사용자 흐름
                  중심의 설계에 집중했습니다. 이를 통해 디자인과 개발의 연결
                  고리를 이해하고, 복잡한 정보를 '이해 → 단순화 → 시각화'의
                  과정으로 정리하여 일관된 톤앤매너로 표현하는 능력을
                  길렀습니다. 저에게 디자인은 단순한 감각의 표현이 아니라,
                  이해와 공감에서 출발한 사용자 경험의 설계라고 생각합니다.
                  사용자 관점에서 생각하며, 직관적이고 완성도 높은 프로덕트를
                  구현하는 것을 목표로 합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="c_inner">
          <div className="left">
            <h2 className="sectionTitle">Skill</h2>
            <p className="subText">실무에서 사용하고 있는 기술스택입니다.</p>
          </div>
          <div className="right">
            <div className="cardList">
              <div className="card_item">
                <div className="wrap">
                  <div className="img_wrap">
                    <img src="/src/assets/images/home/ps.svg" alt="포토샵" />
                  </div>
                  <p className="text">
                    제품 리터칭·색보정·합성 작업에 능숙합니다. 프로모션 배너,
                    이벤트 페이지, 상세페이지 등 실무 중심의 웹 그래픽 제작
                    경험을 다수 보유하고 있습니다.
                  </p>
                </div>
                <ul className="tagList">
                  <li className="list_item">#리터칭</li>
                  <li className="list_item">#웹그래픽제작</li>
                </ul>
              </div>
              <div className="card_item">
                <div className="wrap">
                  <div className="img_wrap">
                    <img src="/src/assets/images/home/ai.svg" alt="일러스트" />
                  </div>
                  <p className="text">
                    벡터 기반의 로고, 아이콘 제작이 가능하며 브랜드 아이덴티티
                    구축 경험이 있습니다.
                  </p>
                </div>
                <ul className="tagList">
                  <li className="list_item">#로고디자인</li>
                  <li className="list_item">#아이콘제작</li>
                  <li className="list_item">#벡터그래픽</li>
                </ul>
              </div>
              <div className="card_item">
                <div className="wrap">
                  <div className="img_wrap">
                    <img src="/src/assets/images/home/figma.svg" alt="피그마" />
                  </div>
                  <p className="text">
                    UI/UX 디자인 시 주력 툴로 사용하며, Component·Auto
                    Layout·Prototype 설계 등 협업 기반 기능에 능숙합니다. 디자인
                    시스템과 토큰 단위를 활용하여 일관된 UI 구조와 인터랙션
                    플로우를 설계할 수 있습니다.
                  </p>
                </div>
                <ul className="tagList">
                  <li className="list_item">#컴포넌트</li>
                  <li className="list_item">#오토 레이아웃</li>
                  <li className="list_item">#디자인시스템</li>
                </ul>
              </div>
              <div className="card_item">
                <div className="wrap">
                  <div className="img_wrap">
                    <img src="/src/assets/images/home/html.svg" alt="HTML" />
                  </div>
                  <p className="text">
                    시멘틱 마크업을 기반으로 구조적인 HTML 설계가 가능하며, 웹
                    표준·접근성·SEO를 고려한 반응형 페이지를 구축할 수 있습니다.
                  </p>
                </div>
                <ul className="tagList">
                  <li className="list_item">#시멘틱 마크업</li>
                  <li className="list_item">#웹표준</li>
                  <li className="list_item">#접근성</li>
                </ul>
              </div>
              <div className="card_item">
                <div className="wrap">
                  <div className="img_wrap">
                    <img src="/src/assets/images/home/css.svg" alt="CSS" />
                  </div>
                  <p className="text">
                    디자인 토큰 시스템을 구축하여 변수 기반의 스타일 관리 및
                    유지보수가 용이한 구조를 구현할 수 있습니다. 애니메이션,
                    상호작용을 활용해 직관적인 인터랙션 UI를 제공합니다.
                  </p>
                </div>
                <ul className="tagList">
                  <li className="list_item">#디자인 토큰</li>
                  <li className="list_item">#변수 활용</li>
                  <li className="list_item">#반응형</li>
                </ul>
              </div>
              <div className="card_item">
                <div className="wrap">
                  <div className="img_wrap">
                    <img
                      src="/src/assets/images/home/js.svg"
                      alt="JavaScript"
                    />
                  </div>
                  <p className="text">
                    바닐라 JS를 활용하여 이벤트 핸들링·DOM 조작·조건 기반
                    인터랙션을 구현할 수 있습니다. ScrollTrigger, Intersection
                    Observer 등을 이용해 상호작용에 따른 애니메이션과 UI 동작을
                    설계할 수 있습니다.
                  </p>
                </div>
                <ul className="tagList">
                  <li className="list_item">#인터랙션 구현</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="c_inner ai_workflow">
          <div className="left">
            <h2 className="sectionTitle">AI Workflow</h2>
            <p className="subText">{aiWorkflowLead}</p>
          </div>
          <div className="right">
            <ul className="cardList">
              {aiWorkflow.map((card) => (
                <li key={card.title} className="card_item">
                  <div className="wrap">
                    <h3 className="ai_card_title">{card.title}</h3>
                    <p className="text">{card.text}</p>
                    <p className="ai_card_judgment">
                      <strong>판단 포인트</strong>
                      {card.judgment}
                    </p>
                  </div>
                  <ul className="tagList" aria-label="사용 도구">
                    {card.tools.map((tool) => (
                      <li key={tool} className="list_item">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="c_inner problem_solving">
          <div className="left">
            <h2 className="sectionTitle">Problem Solving</h2>
            <p className="subText">{problemSolvingLead}</p>
          </div>
          <div className="right">
            <ul className="cardList problem_list">
              {problemCases.map((item) => (
                <li key={item.title} className="card_item">
                  <p className="problem_context">{item.context}</p>
                  <h3 className="ai_card_title">{item.title}</h3>
                  <dl className="problem_steps">
                    {problemSteps.map((step) => (
                      <div key={step.key} className="problem_step">
                        <dt>{step.label}</dt>
                        <dd>{item.steps[step.key]}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section ref={projectSectionRef} className="c_section project">
        <div className="c_inner">
          <div className="left">
            <h2 className="sectionTitle">Project</h2>
            <p className="subText">
              카테고리에 맞춰 작업물을 확인하실 수 있으며,
              <span className="block">클릭 시 상세화면을 볼 수 있습니다.</span>
            </p>
            <div className="project_tabs" role="group" aria-label="프로젝트 분류">
              <div className="project_tab_slider" style={sliderStyle}></div>
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  ref={(el) => (tabRefs.current[cat.key] = el)}
                  className={`project_tab ${
                    activeFilter === cat.key ? "active" : ""
                  }`}
                  aria-pressed={activeFilter === cat.key}
                  onClick={() => setActiveFilter(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
          <div className="right">
            {activeFilter === "all" ? (
              <>
                <div className="project_group">
                  <h3 className="project_group_title">대표 프로젝트</h3>
                  <ul className="project_grid">
                    {projects
                      .filter((item) => item.featured)
                      .map((item) => (
                        <ProjectCard
                          key={item.id}
                          item={item}
                          onOpen={setSelectedItem}
                        />
                      ))}
                  </ul>
                </div>
                <div className="project_group">
                  <h3 className="project_group_title">전체 프로젝트</h3>
                  <ul className="project_grid">
                    {projects
                      .filter((item) => !item.featured)
                      .map((item) => (
                        <ProjectCard
                          key={item.id}
                          item={item}
                          onOpen={setSelectedItem}
                        />
                      ))}
                  </ul>
                </div>
              </>
            ) : (
              <ul className="project_grid">
                {projects
                  .filter((item) => item.categories.includes(activeFilter))
                  .map((item) => (
                    <ProjectCard
                      key={item.id}
                      item={item}
                      onOpen={setSelectedItem}
                    />
                  ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <Modal item={selectedItem} onClose={closeModal} />
    </div>
  );
}

export default Home;
