import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { Bars3Icon, ChevronDownIcon } from "@heroicons/react/24/outline";

interface NavbarProps {
  onToggleSidebar: () => void;
}

export default function Navbar({ onToggleSidebar }: NavbarProps) {
  return (
    <div className="bg-white shadow px-4 py-3 flex justify-between items-center">
      {/* Left side - Sidebar toggle + title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded hover:bg-gray-100 transition-colors"
        >
          <Bars3Icon className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold">Dashboard</h1>
      </div>

      {/* Right side - Account dropdown */}
      <Menu as="div" className="relative inline-block text-left">
        <Menu.Button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 transition-colors">
          <img
            src="https://ui-avatars.com/api/?name=John+Doe&background=random"
            alt="avatar"
            className="w-8 h-8 rounded-full"
          />
          <span className="hidden sm:inline font-medium text-gray-700">
            John Doe
          </span>
          <ChevronDownIcon className="w-4 h-4 text-gray-500" />
        </Menu.Button>

        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute right-0 mt-2 w-44 origin-top-right bg-white border border-gray-200 rounded-lg shadow-lg focus:outline-none overflow-hidden">
            <div className="py-1">
              <Menu.Item>
                {({ active }: { active: boolean }) => (
                  <button
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full text-left px-4 py-2 text-sm text-gray-700`}
                  >
                    Profile
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }: { active: boolean }) => (
                  <button
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full text-left px-4 py-2 text-sm text-gray-700`}
                  >
                    Settings
                  </button>
                )}
              </Menu.Item>
              <div className="border-t border-gray-200 my-1" />
              <Menu.Item>
                {({ active }: { active: boolean }) => (
                  <button
                    className={`${
                      active ? "bg-red-100 text-red-700" : "text-red-600"
                    } block w-full text-left px-4 py-2 text-sm font-medium`}
                  >
                    Logout
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
}
