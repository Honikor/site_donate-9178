import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Faq from "./pages/faq";
import Info from "./pages/info";
import Contact from "./pages/contact";
import Rules from "./pages/rules";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/faq" component={Faq} />
        <Route path="/info" component={Info} />
        <Route path="/contact" component={Contact} />
        <Route path="/rules" component={Rules} />
      </Switch>
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
