import style from "./Button.module.css";

function Button({ children, onClick, type = "button" }) {
  return (
    <div>
      <button onClick={onClick} type={type} className={style.button}>
        {children}
      </button>
    </div>
  );
}

export default Button;
