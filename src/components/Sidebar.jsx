import { pages, profile } from '../data/portfolio.js';
import { asset } from '../utils/asset.js';

const isActive = (current, path) =>
  path === '/' ? current === '/' : current === path || current.startsWith(`${path}/`);

export default function Sidebar({ current }) {
  return (
    <aside>
      <div className="menu_list">
        {pages.map((page) => (
          <div
            key={page.path}
            className={`nav-item pointer${isActive(current, page.path) ? ' active' : ''}`}
          >
            <a href={`#${page.path}`} className="menu" aria-label={`Go to ${page.label} page`}>
              <i className={`${page.icon} fs-16`}></i>
            </a>
            <span className="tooltiptext">{page.label}</span>
          </div>
        ))}

        <div className="nav-item pointer">
          <a
            href={asset(profile.resumePath)}
            download={profile.name}
            aria-label="Download resume"
          >
            <i className="fa-regular fa-file fs-16"></i>
          </a>
          <span className="tooltiptext">Download CV</span>
        </div>

        {/* <div className="nav-item pointer">
          <a
            href={profile.oldPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View previous portfolio version"
          >
            <i className="fa-solid fa-code-compare fs-16"></i>
          </a>
          <span className="tooltiptext">Old version</span>
        </div> */}
      </div>
    </aside>
  );
}
