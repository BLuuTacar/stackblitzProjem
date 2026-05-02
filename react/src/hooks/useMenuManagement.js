import { useState, useEffect } from 'react';
import {
  getDefaultMenuItems,
  getDeveloperMenuItem,
} from '../config/menuConfig';
import { LS_KEYS } from '../constants/index';

export const useMenuManagement = (devMode, handleDevModeClick) => {
  const [menuItems, setMenuItems] = useState(() =>
    getDefaultMenuItems(handleDevModeClick)
  );

  // LocalStorage'dan menü sırasını yükle
  useEffect(() => {
    const savedMenuOrder = localStorage.getItem(LS_KEYS.MENU_ORDER);
    if (savedMenuOrder) {
      try {
        const orderIds = JSON.parse(savedMenuOrder);
        const defaultItems = getDefaultMenuItems(handleDevModeClick);
        const orderedItems = orderIds
          .map((id) => defaultItems.find((item) => item.id === id))
          .filter(Boolean);

        const newItems = defaultItems.filter(
          (item) => !orderIds.includes(item.id)
        );

        setMenuItems([...orderedItems, ...newItems]);
      } catch (e) {
        console.error('Menü sırası yüklenemedi:', e);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 🔧 FIX: Sadece component mount'ta çalışsın

  // Geliştirici modu açıldığında menüye ekle
  useEffect(() => {
    if (devMode) {
      setMenuItems((prev) => {
        if (prev.some((item) => item.id === 'gelistirici')) return prev;
        return [...prev, getDeveloperMenuItem()];
      });
    } else {
      setMenuItems((prev) => prev.filter((item) => item.id !== 'gelistirici'));
    }
  }, [devMode]);

  // Menü sırasını güncelle
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setMenuItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        // arrayMove fonksiyonu inline
        const result = Array.from(items);
        const [removed] = result.splice(oldIndex, 1);
        result.splice(newIndex, 0, removed);

        // LocalStorage'a kaydet
        localStorage.setItem(
          LS_KEYS.MENU_ORDER,
          JSON.stringify(result.map((item) => item.id))
        );

        return result;
      });
    }
  };

  return {
    menuItems,
    setMenuItems,
    handleDragEnd,
  };
};
