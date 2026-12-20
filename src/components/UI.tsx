import { useEffect, useRef, type ReactNode } from "react";
import { X, Volume2 } from "lucide-react";
import { speak, stop } from "../services/media";
import { useGame } from "../domain/state";
export function Dialog({
  children,
  title,
  close,
  className,
  extra,
  footer,
}: {
  children: ReactNode;
  title: string;
  className?: string;
  extra?: ReactNode;
  footer?: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => {
      stop();
      dialog.close();
    };
  }, []);
  return (
    <dialog
      aria-label={title}
      className={className}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section>
        <header>
          <h2>{title}</h2>
          {extra}
          <button className="round" aria-label="關閉" onClick={close}>
            <X />
          </button>
        </header>
        {children}
      </section>
      {footer}
    </dialog>
  );
}
export function Listen({
  text,
  label = "聽一聽",
  onError,
}: {
  text: string;
  label?: string;
  onError: (s: string) => void;
}) {
  const [{ sound, voice }] = useGame();
  return (
    <button
      aria-label={label}
      className="round"
      onClick={() =>
        sound
          ? !voice
            ? onError("導覽語音已關閉，可在設定開啟。")
            : speak(text, () => onError("找不到本機國語語音，請看文字提示喔！"))
          : onError("聲音關閉中，請先開啟聲音。")
      }
    >
      <Volume2 />
    </button>
  );
}
