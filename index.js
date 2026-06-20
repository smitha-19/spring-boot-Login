import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Clock from './Clock';
import CounterClock from './CounterClock';
import EffectHook from './EffectHook';
import DependencyArray from './DependencyArray';
import { LoginValidation } from './LoginValidation';
import { LoginHook } from './LoginHook';
import OnchangeEvent from './OnchangeEvent';
import Signin from './Signin';
import Myrouting from './Myrouting';
import LoginRoute from './LoginRoute';
import FrontendConnect from './FrontendConnect';
import MultiTable from './MultiTable';
import { Loginforspringboot } from './Loginforspringboot';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <CounterClock />  */}
     {/* <EffectHook /> */}
    {/* <DependencyArray /> */}
    {/* <LoginValidation /> */}
    {/* <LoginHook  /> */}
    {/* <OnchangeEvent /> */}
    {/* <Signin /> */}
    <LoginRoute />
    {/* <FrontendConnect /> */}
    {/* <MultiTable /> */}
    {/* <Loginforspringboot /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
