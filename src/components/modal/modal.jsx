import React, { useEffect, useState, useRef } from "react";
import "../../style/components/modal.css";

const toolIcons = {
  photoshop: { src: "/src/assets/images/home/ps.svg", name: "Photoshop" },
  illustrator: { src: "/src/assets/images/home/ai.svg", name: "Illustrator" },
  figma: { src: "/src/assets/images/home/figma.svg", name: "Figma" },
  html: { src: "/src/assets/images/home/html.svg", name: "HTML" },
  css: { src: "/src/assets/images/home/css.svg", name: "CSS" },
  javascript: { src: "/src/assets/images/home/js.svg", name: "JavaScript" },
  gpt: { src: "/src/assets/images/home/gpt.svg", name: "ChatGPT" },
  copilot: { src: "/src/assets/images/home/copilot.svg", name: "Copilot" },
  claude: { src: "/src/assets/images/home/claude.svg", name: "Claude" },
};

const roleLabels = { plan: "기획", design: "디자인", build: "구현" };

// 상세 본문 블록 (데이터가 있을 때만 렌더링)
const StoryBlock = ({ title, children }) => (
  <section className="modal_story_block">
    <h3 className="modal_story_title">{title}</h3>
    {children}
  </section>
);

const StoryList = ({ items }) => (
  <ul className="modal_story_list">
    {items.map((text, i) => (
      <li key={i}>{text}</li>
    ))}
  </ul>
);

const ImageList = ({ images, title }) => (
  <div className="modal_images">
    {images.map((image, i) => (
      <div key={i} className={`img_wrap ${image.type || ""}`}>
        <img
          src={image.src}
          alt={image.alt || `${title} 화면 ${i + 1}`}
          loading="lazy"
        />
      </div>
    ))}
  </div>
);

const Modal = ({ item, onClose }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const overlayRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!item) return;

    document.body.style.overflow = "hidden";

    // 열릴 때 닫기 버튼으로 포커스, 닫히면 이전 위치로 복귀
    const prevFocus = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
      prevFocus?.focus?.();
    };
  }, [item, onClose]);

  useEffect(() => {
    if (!item || !overlayRef.current) return;

    const handleScroll = () => {
      const scrollTop = overlayRef.current.scrollTop;
      setShowScrollTop(scrollTop > 300);
    };

    const overlay = overlayRef.current;
    overlay.scrollTop = 0;
    overlay.addEventListener("scroll", handleScroll);

    // 초기 체크
    handleScroll();

    return () => {
      overlay.removeEventListener("scroll", handleScroll);
    };
  }, [item]);

  if (!item) return null;

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose?.();
  };

  const handleScrollToTop = () => {
    if (overlayRef.current) {
      overlayRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const roleEntries = Object.entries(item.role || {});
  const hasStory =
    item.problem || item.before || item.intents || item.ai || item.outcome;

  return (
    <div className="modal_overlay" ref={overlayRef}>
      <div
        className="modal_content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal_title"
      >
        <button
          ref={closeRef}
          type="button"
          className="modal_close"
          onClick={handleClose}
        >
          닫기
        </button>
        <button
          type="button"
          className={`modal_scroll_top ${showScrollTop ? "show" : ""}`}
          onClick={handleScrollToTop}
          aria-label="맨 위로 스크롤"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M5 12L12 5L19 12M12 5V19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="modal_info">
          <div className="info_text">
            <h2 className="modal_title" id="modal_title">
              {item.title}
            </h2>
            <div className="info_wrap">
              <h3 className="sub_title">서비스 요약</h3>
              <p className="modal_desc">{item.desc}</p>
            </div>
            {item.company && (
              <div className="info_wrap">
                <h3 className="sub_title">소속</h3>
                <p className="modal_desc">{item.company}</p>
              </div>
            )}
            {item.period && (
              <div className="info_wrap">
                <h3 className="sub_title">작업 기간</h3>
                <p className="modal_desc">{item.period}</p>
              </div>
            )}
            {roleEntries.length > 0 && (
              <div className="info_wrap">
                <h3 className="sub_title">담당 역할</h3>
                <dl className="modal_role">
                  {roleEntries.map(([key, value]) => (
                    <div key={key} className="modal_role_row">
                      <dt>{roleLabels[key]}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {item.labels?.length > 0 && (
              <div className="info_wrap">
                <h3 className="sub_title">작업 형태</h3>
                <p className="modal_desc">{item.labels.join(", ")}</p>
              </div>
            )}
            {item.tools && (
              <div className="info_wrap">
                <h3 className="sub_title">사용 스킬</h3>
                <ul className="modal_tools">
                  {item.tools.map((tool) => (
                    <li key={tool}>
                      <img
                        src={toolIcons[tool].src}
                        alt={toolIcons[tool].name}
                        title={toolIcons[tool].name}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.link && (
              <a
                href={item.link}
                className="modal_btn"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  // React Router(HashRouter)를 우회하여 직접 링크 이동
                  if (
                    item.link.startsWith("/src/publishing/") ||
                    item.link.startsWith("../")
                  ) {
                    e.preventDefault();
                    // 새 창에서 열기
                    window.open(item.link, "_blank", "noopener,noreferrer");
                  }
                }}
              >
                링크이동
                <span className="blind">(새 창)</span>
                <img src="/src/assets/images/home/right_arrow.svg" alt="" />
              </a>
            )}
          </div>
          <div className="modal_thumnail">
            {item.thumbnail ? (
              <img src={item.thumbnail} alt={`${item.title} 대표 이미지`} />
            ) : (
              <div className="modal_placeholder">이미지 준비 중</div>
            )}
          </div>
        </div>

        {hasStory && (
          <div className="modal_story">
            {item.problem && (
              <StoryBlock title="문제 정의">
                <StoryList items={item.problem} />
              </StoryBlock>
            )}
            {item.before && (
              <StoryBlock title="기존 문제점">
                {item.before.issues && <StoryList items={item.before.issues} />}
                {item.before.imgs && (
                  <ImageList
                    images={item.before.imgs}
                    title={`${item.title} 개선 전`}
                  />
                )}
              </StoryBlock>
            )}
            {item.intents && (
              <StoryBlock title="디자인 의도">
                <div className="modal_intents">
                  {item.intents.map((intent, i) => (
                    <article key={i} className="modal_intent">
                      <h4 className="modal_intent_title">{intent.screen}</h4>
                      <dl className="modal_intent_info">
                        <div>
                          <dt>화면 성격</dt>
                          <dd>{intent.type}</dd>
                        </div>
                        <div>
                          <dt>사용자 목표</dt>
                          <dd>{intent.goal}</dd>
                        </div>
                        <div>
                          <dt>설계 의도</dt>
                          <dd>{intent.intent}</dd>
                        </div>
                      </dl>
                      <StoryList items={intent.methods} />
                    </article>
                  ))}
                </div>
              </StoryBlock>
            )}
            {item.ai && (
              <StoryBlock title="AI 활용">
                <StoryList items={item.ai} />
              </StoryBlock>
            )}
            {item.outcome && (
              <StoryBlock title="성과">
                <StoryList items={item.outcome} />
              </StoryBlock>
            )}
          </div>
        )}

        {item.imgs?.length > 0 ? (
          <ImageList images={item.imgs} title={item.title} />
        ) : (
          item.status === "preparing" && (
            <p className="modal_preparing">산출물 이미지를 준비 중입니다.</p>
          )
        )}
      </div>
    </div>
  );
};

export default Modal;
