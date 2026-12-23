import { DemoTrigger } from "./DemoDialog";
import { Icon } from "./Icon";

export function MobileBar() {
  return (
    <div role="group" aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-sand bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      <DemoTrigger className="flex min-h-14 items-center justify-center gap-2 font-bold text-palm outline-offset-[-4px]!">
        <Icon name="phone" className="size-5" />Call
      </DemoTrigger>
      <DemoTrigger className="on-dark flex min-h-14 items-center justify-center gap-2 bg-palm font-bold text-white outline-offset-[-4px]!">
        <Icon name="message" className="size-5" />Message
      </DemoTrigger>
    </div>
  );
}
