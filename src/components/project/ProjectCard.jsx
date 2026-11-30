const typeLabels = {
  uiux: { label: "UI·UX", className: "project_card_type_design" },
  publishing: { label: "퍼블리싱", className: "project_card_type_publishing" },
  graphic: { label: "그래픽", className: "project_card_type_graphic" },
};

function ProjectCard({ item, onOpen }) {
  return (
    <li className="project_card">
      <div className="project_card_image">
        {item.thumbnail ? (
          <img src={item.thumbnail} alt="" />
        ) : (
          <div className="project_card_placeholder">이미지 준비 중</div>
        )}
        {item.live && <span className="project_card_live">Live</span>}
      </div>
      <div className="project_card_content">
        <h3 className="project_card_title">
          {/* 카드 전체 클릭 영역은 ::after로 확장 */}
          <button
            type="button"
            className="project_card_btn"
            onClick={() => onOpen(item)}
            aria-haspopup="dialog"
          >
            {item.title}
          </button>
        </h3>
        {item.desc && <p className="project_card_desc">{item.desc}</p>}
        <div className="project_card_badges">
          {item.categories?.map((key) => (
            <span
              key={key}
              className={`project_card_type ${typeLabels[key].className}`}
            >
              {typeLabels[key].label}
            </span>
          ))}
          {item.isPersonal && (
            <span className="project_card_type project_card_type_personal">
              개인작업
            </span>
          )}
        </div>
      </div>
    </li>
  );
}

export default ProjectCard;
