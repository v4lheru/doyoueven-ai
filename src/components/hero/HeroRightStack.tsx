import { HeroCodeBlock } from "./HeroCodeBlock";
import { HeroTerminal } from "./HeroTerminal";

export const HeroRightStack = () => {
  return (
    <div className="relative w-[520px] h-[500px] lg:w-[580px] lg:h-[560px]">
      {/* Top: Terminal */}
      <div className="absolute top-0 left-0 z-20 rotate-[1deg]">
        <HeroTerminal />
      </div>

      {/* Bottom: Code Block - small gap from terminal */}
      <div className="absolute top-[200px] left-[10%] z-10 rotate-[-1deg]">
        <HeroCodeBlock />
      </div>
    </div>
  );
};
