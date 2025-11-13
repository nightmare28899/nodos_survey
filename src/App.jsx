import React, {Suspense, lazy} from "react";
import {App as AntdApp} from 'antd';
import '@ant-design/v5-patch-for-react-19';
import {Routes, Route, Navigate} from "react-router-dom";
import {NotificationContext} from "@/context/NotificationContext";
import '@/index.css';

const HomeView = lazy(() => import('@/views/home/HomeView'));

function App() {
    const {notification} = AntdApp.useApp();

    return (
        <NotificationContext.Provider value={notification}>
            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path="/" element={<Navigate to="/home" replace/>}/>
                    <Route path="/home" element={<HomeView/>}/>
                </Routes>
            </Suspense>
        </NotificationContext.Provider>
    );
}

export default App;
