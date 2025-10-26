import React from 'react';
import { Tab } from '@headlessui/react';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function Tabs({ children, defaultValue, onValueChange }) {
  const defaultIndex = React.Children.toArray(children)
    .filter(child => child.type === TabsContent)
    .findIndex(child => child.props.value === defaultValue);

  return (
    <Tab.Group defaultIndex={defaultIndex} onChange={selectedIndex => {
      const value = React.Children.toArray(children)
        .filter(child => child.type === TabsContent)[selectedIndex]?.props.value;
      onValueChange?.(value);
    }}>
      {children}
    </Tab.Group>
  );
}

export function TabsList({ children, className, ...props }) {
  return (
    <Tab.List 
      className={classNames(
        'inline-flex h-10 items-center justify-center rounded-lg bg-gray-100 p-1 text-gray-500',
        className
      )}
      {...props}
    >
      {children}
    </Tab.List>
  );
}

export function TabsTrigger({ children, className, ...props }) {
  return (
    <Tab
      className={({ selected }) => classNames(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium',
        'ring-offset-white transition-all focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        selected 
          ? 'bg-white text-gray-900 shadow-sm' 
          : 'text-gray-500 hover:text-gray-700',
        className
      )}
      {...props}
    >
      {children}
    </Tab>
  );
}

// eslint-disable-next-line no-unused-vars
export function TabsContent({ children, value: _, className, ...props }) {
  return (
    <Tab.Panel
      className={classNames(
        'mt-6 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2',
        className
      )}
      {...props}
    >
      {children}
    </Tab.Panel>
  );
}