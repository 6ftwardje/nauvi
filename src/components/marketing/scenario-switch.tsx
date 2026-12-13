import s from "./scenario-switch.module.css";

type ScenarioSwitchProps = {
  label: string;
  options: [string, string];
  active: boolean;
  onChange: (value: boolean) => void;
};

export function ScenarioSwitch({ label, options, active, onChange }: ScenarioSwitchProps) {
  return (
    <div role="group" aria-label={label} className={s.switch}>
      <strong>{label}</strong>
      <div>
        {options.map((option, index) => (
          <button type="button" key={option} aria-pressed={active === (index === 1)} onClick={() => onChange(index === 1)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
