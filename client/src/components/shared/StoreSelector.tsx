import { Check, ChevronsUpDown, Store as StoreIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from "react"
import { useAppStore } from "@/lib/store"

export function StoreSelector() {
  const [open, setOpen] = useState(false)
  const { currentTenant, currentStore, setStore } = useAppStore()

  if (!currentTenant) return null;

  if (!currentStore && currentTenant.stores.length > 0) {
    setStore(currentTenant.stores[0])
  }

  const selectedStore = currentStore || currentTenant.stores[0]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-sidebar-accent/10 border-sidebar-border hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200"
        >
          <div className="flex items-center gap-2 truncate">
            <StoreIcon className="h-4 w-4 shrink-0 opacity-70" />
            <span className="truncate">{selectedStore?.name}</span>
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0 border-sidebar-border bg-sidebar text-sidebar-foreground">
        <Command className="bg-transparent">
          <CommandInput placeholder="Search store..." className="h-9" />
          <CommandList>
            <CommandEmpty>No store found.</CommandEmpty>
            <CommandGroup heading="Active Stores">
              {currentTenant.stores.map((store) => (
                <CommandItem
                  key={store.id}
                  value={store.name}
                  onSelect={() => {
                    setStore(store)
                    setOpen(false)
                  }}
                  className="aria-selected:bg-sidebar-accent aria-selected:text-sidebar-accent-foreground"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedStore?.id === store.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {store.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
