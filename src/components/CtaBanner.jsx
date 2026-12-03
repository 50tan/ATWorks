import { waUrl } from './Start.jsx';
import WinBar from './Window.jsx';

export default function CtaBanner() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="win blue reveal">
          <WinBar title="HELLO.EXE" />
          <div className="win-body flex flex-wrap items-center justify-between gap-5">
            <p className="script text-[2.2rem] leading-[1.1]">Got something in mind?</p>
            <div className="flex flex-wrap gap-[18px]">
              <a className="btn alt" href="#start">Tell us your idea</a>
              {waUrl && <a className="btn alt" href={waUrl} target="_blank" rel="noopener">Chat on WhatsApp</a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
