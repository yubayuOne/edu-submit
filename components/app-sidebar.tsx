"use client"

import * as React from "react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { getTodayDate, getMinTime } from "@/lib/date"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { LayoutDashboardIcon, FolderIcon, Settings2Icon, CommandIcon, Calendar, CirclePlusIcon } from "lucide-react"


import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "./ui/textarea"

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: (
        <LayoutDashboardIcon
        />
      ),
    },
    {
      title: "Calendar",
      url: "/dashboard/calendar",
      icon: (
        <Calendar
        />
      ),
    },
    {
      title: "Archive",
      url: "/dashboard/archive",
      icon: (
        <FolderIcon
        />
      ),
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: (
        <Settings2Icon
        />
      ),
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  // ✅ helper
  const isActive = (url: string) => {
    if (url === "/dashboard") return pathname === url
    return pathname === url || pathname.startsWith(url + "/")
  }

  // ✅ siapkan data sebelum render
  const menus = data.navMain.map((item) => ({
    ...item,
    active: isActive(item.url),
  }))

  const [date, setDate] = useState("")

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <a href="#">
                <CommandIcon className="size-5!" />
                <span className="text-base font-semibold">KPPS Inc.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarMenu>

              <Dialog>
                <form>
                  <DialogTrigger asChild>
                    <SidebarMenuButton
                      tooltip="Quick Create"
                      className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
                    >
                      <CirclePlusIcon
                      />
                      <span>Quick Create</span>
                    </SidebarMenuButton>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Edit profile</DialogTitle>
                      <DialogDescription>
                        Make changes to your profile here. Click save when you&apos;re
                        done.
                      </DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                      <Field>
                        <Label htmlFor="name">Nama Tugas*</Label>
                        <Input id="name" name="name" />
                      </Field>
                      <Field>
                        <Label htmlFor="deskripsi">Deskripsi Tugas</Label>
                        <Textarea id="deskripsi" name="deskripsi" />
                      </Field>
                      <Field>
                        <Label htmlFor="deadline">Deadline</Label>
                        <Input
                          id="deadline-date"
                          name="deadline-date"
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          min={getTodayDate()}
                        />
                      </Field>
                      {date && (
                        <Field>
                          <Label htmlFor="deadline-time">Deadline</Label>
                          <Input
                            id="deadline-time"
                            name="deadline-time"
                            type="time"
                            min={getMinTime(date)}
                          />
                        </Field>
                      )}
                    </FieldGroup>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button type="submit">Buat Tugas</Button>
                    </DialogFooter>
                  </DialogContent>
                </form>
              </Dialog>
            </SidebarMenu>
            <SidebarMenu>
              {menus.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={item.active}
                    className={item.active
                      ? "bg-blue-100 text-blue-600"
                      : "hover:text-primary-foreground"}
                  >
                    <Link href={item.url}>
                      {item.icon}
                      {item.title}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
