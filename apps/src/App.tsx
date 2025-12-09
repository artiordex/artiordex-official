/**
 * Description : App.ts -📌 레이아웃 최상위 설정 및 페이지 라우터 연결
 상상 * Author : Shiwoo Min
 * Date : 2025-09-16
 */
/* SPA 라우팅 완성 후 풀기 */
import { HashRouter } from "react-router-dom";
import { AppRoutes } from "@/router/index";

const App = () => {
  return (
    <HashRouter>
      <AppRoutes /> 
    </HashRouter>
  );
};

export default App;
