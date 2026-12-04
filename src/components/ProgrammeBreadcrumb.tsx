import { programmesPath } from '../data/programmes';

const ProgrammeBreadcrumb = ({ title }: { title?: string }) => (
  <nav className="programme-breadcrumb" aria-label="Breadcrumb">
    <ol>
      <li><a href="/">Home</a></li>
      <li><span aria-hidden="true">&rsaquo;</span>
        {title ? <a href={programmesPath}>Programmes</a> : <span aria-current="page">Programmes</span>}
      </li>
      {title && <li><span aria-hidden="true">&rsaquo;</span><span aria-current="page">{title}</span></li>}
    </ol>
  </nav>
);

export default ProgrammeBreadcrumb;
