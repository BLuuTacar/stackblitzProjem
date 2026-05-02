import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, ChevronUp, ChevronDown } from 'lucide-react';

const SortableMenuItem = ({
  id,
  item,
  activeTab,
  menuOpen,
  toggleMenu,
  setActiveTab,
  theme,
  fontSize,
  t,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  // Alt menü olan öğe
  if (item.children) {
    return (
      <div ref={setNodeRef} style={style} className="mb-1">
        <div className="flex items-center gap-2">
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            <GripVertical size={16} className="text-gray-400" />
          </div>
          <button
            onClick={() => toggleMenu(item.id)}
            className={`flex-1 text-left px-4 py-3 rounded-lg flex justify-between items-center ${t.hover} ${t.text}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            <span>
              {item.icon} {item.label}
            </span>
            {menuOpen[item.id] ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </button>
        </div>
        {menuOpen[item.id] && (
          <div className="ml-4 mt-1 space-y-1">
            {item.children.map((child) => (
              <button
                key={child.id}
                onClick={() => {
                  setActiveTab(child.tab);
                  // Diğer açık menüleri kapat (kendisi hariç)
                  Object.keys(menuOpen).forEach((key) => {
                    if (key !== item.id && menuOpen[key]) {
                      toggleMenu(key);
                    }
                  });
                }}
                className={`w-full text-left px-4 py-2 rounded-lg ${
                  activeTab === child.tab
                    ? 'bg-blue-600 text-white'
                    : `${t.hover} ${t.text}`
                }`}
                style={{ fontSize: `${fontSize - 1}px` }}
              >
                {child.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Tek öğe
  return (
    <div ref={setNodeRef} style={style} className="mb-1">
      <div className="flex items-center gap-2">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
        >
          <GripVertical size={16} className="text-gray-400" />
        </div>
        <button
          onClick={() => {
            setActiveTab(item.tab);
            if (item.onClickExtra) item.onClickExtra();
            // Tüm açık menüleri kapat
            Object.keys(menuOpen).forEach((key) => {
              if (menuOpen[key]) toggleMenu(key);
            });
          }}
          className={`flex-1 text-left px-4 py-3 rounded-lg ${
            activeTab === item.tab
              ? 'bg-blue-600 text-white'
              : `${t.hover} ${t.text}`
          }`}
          style={{ fontSize: `${fontSize}px` }}
        >
          {item.icon} {item.label}
        </button>
      </div>
    </div>
  );
};

export default SortableMenuItem;
