import { Check, ChevronsUpDown, Building2 } from "lucide-react"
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
import { MOCK_TENANTS } from "@/lib/mock-data"

export function TenantSelector() {
  const [open, setOpen] = useState(false)
  const { currentTenant, setTenant } = useAppStore()

  if (!currentTenant && MOCK_TENANTS.length > 0) {
    setTenant(MOCK_TENANTS[0])
  }

  const selectedTenant = currentTenant || MOCK_TENANTS[0]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-sidebar-accent/30 border-sidebar-border hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200"
        >
          <div className="flex items-center gap-2 truncate">
            <Building2 className="h-4 w-4 shrink-0 opacity-70" />
            <span className="truncate font-medium">{selectedTenant?.name}</span>
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0 border-sidebar-border bg-sidebar text-sidebar-foreground">
        <Command className="bg-transparent">
          <CommandInput placeholder="Search tenant..." className="h-9" />
          <CommandList>
            <CommandEmpty>No tenant found.</CommandEmpty>
            <CommandGroup heading="Available Tenants">
              {MOCK_TENANTS.map((tenant) => (
                <CommandItem
                  key={tenant.id}
                  value={tenant.name}
                  onSelect={() => {
                    setTenant(tenant)
                    setOpen(false)
                  }}
                  className="aria-selected:bg-sidebar-accent aria-selected:text-sidebar-accent-foreground"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedTenant?.id === tenant.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {tenant.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
