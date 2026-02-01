import React from 'react';
import ReactDOM from 'react-dom'; // Import จาก 'react-dom' ตรงๆ
import App from './app';

export const mount = (el: HTMLElement) => {
  // ใช้ ReactDOM.createRoot ผ่านการเรียกจากตัวแปรหลัก (ถ้า React 18)
  // หรือใช้ ReactDOM.render (ถ้าต้องการความชัวร์ที่สุดในการเชื่อมต่อ)
  const root = (ReactDOM as any).createRoot(el); 
  root.render(<App />);
  
  return () => root.unmount();
};