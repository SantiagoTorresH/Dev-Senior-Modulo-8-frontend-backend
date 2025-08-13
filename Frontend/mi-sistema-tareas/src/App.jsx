
import './App.css'
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import TaskList from "./components/TaskList.jsx";
import {useState} from "react";
import AuthPanel from "./components/AuthPanel.jsx";

// import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

function App() {
//   const [currentView, setCurrentView] = useState('auth');
    const [currentView, setCurrentView] = useState('task');

    if (currentView === 'auth') {
        return (
            <AuthProvider>
                <AuthPanel />
            </AuthProvider>
        )
    }
    return (
    <>
    <AuthProvider>
        <Router>
            <Switch>
                <Route path="/" component={TaskList} exact />
                <Route path="/auth" component={AuthPanel} />
                <Route path="/login" component={Login} />
                <Route path="/register" component={Register} />
            </Switch>
        </Router>
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 py-8">
                <TaskList />
            </main>
            <Footer />
        </div>
    </AuthProvider>
    </>
    )
}

export default App
