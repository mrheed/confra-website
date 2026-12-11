import { ConfraMark } from '@/components/mark';
import { Button } from '@/components/ui/button';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu';
import type { Copy } from '@/copy';

export function SiteHeader({ t }: { t: Copy }) {
  return (
    <header className="relative z-20 mx-auto flex h-16 w-full max-w-6xl items-center gap-8 px-6">
      <a href="#" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
        <ConfraMark size={22} className="text-brand" />
        Confra
      </a>
      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList>
          {t.nav.map(([item, href]) => (
            <NavigationMenuItem key={item}>
              <NavigationMenuLink href={href} className={`${navigationMenuTriggerStyle()} bg-transparent text-muted-foreground hover:text-foreground`}>
                {item}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <div className="ml-auto flex items-center gap-2">
        <Button asChild size="sm" className="rounded-full px-4"><a href="#waitlist">{t.join}</a></Button>
      </div>
    </header>
  );
}
