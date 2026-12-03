// title bar of the retro window: three dots, a label, optional extra control
export default function WinBar({ title, children }) {
  return <div className="win-bar"><i></i><i></i><i></i><b>{title}</b>{children}</div>;
}
