// =============================================================================
// App shell — hash router + global state + mount.
// PAGES.* are produced by build.mjs (each page's `Component`, wrapped in scope).
// =============================================================================

const ROUTES = [
  { name: "Splash",        path: "/",                  component: PAGES.Splash,        title: "byalah — gather over tea" },
  { name: "SignUp",        path: "/signup",            component: PAGES.SignUp,        title: "Join byalah" },
  { name: "ForgotPassword",path: "/forgot",            component: PAGES.ForgotPassword,title: "Reset password · byalah" },
  { name: "SignIn",        path: "/signin",            component: PAGES.SignIn,        title: "Sign in · byalah" },
  { name: "OtpVerify",     path: "/otp",               component: PAGES.OtpVerify,     title: "Verify · byalah" },
  { name: "Messages",      path: "/messages",          component: PAGES.Messages,      title: "Messages" },
  { name: "Home",          path: "/home",              component: PAGES.Home,          title: "Home · byalah" },
  { name: "EventSettings", path: "/event/:id/settings",component: PAGES.EventSettings, title: "Manage · byalah", getData: (p) => computeEventSettingsData(parseInt(p.id, 10)) },
  { name: "EventDetail",   path: "/event/:id",         component: PAGES.EventDetail,   title: "Gathering · byalah", getData: (p) => computeEventDetailData(parseInt(p.id, 10)) },
  { name: "CreateEvent",   path: "/create",            component: PAGES.CreateEvent,   title: "Create · byalah" },
  { name: "Profile",       path: "/profile",           component: PAGES.Profile,       title: "Profile · byalah" },
  { name: "Calendar",      path: "/calendar",          component: PAGES.Calendar,      title: "Calendar · byalah", getData: () => computeCalendarData() },
  { name: "Explore",       path: "/explore",           component: PAGES.Explore,       title: "Explore · byalah", getData: () => computeExploreData() },
  { name: "Settings",      path: "/settings",          component: PAGES.Settings,      title: "Settings · byalah" },
];

function getHashPath() {
  let h = window.location.hash || "";
  if (h[0] === "#") h = h.slice(1);
  h = h.split("?")[0];
  if (!h) h = "/";
  return h;
}

function matchRoute(path) {
  for (const route of ROUTES) {
    const params = matchPath(route.path, path);
    if (params) return { route, params };
  }
  return { route: null, params: {} };
}

function makeInitialGlobalState(initialData) {
  return {
    user: (initialData && initialData.user) || null,
    cities: (initialData && initialData.cities) || [],
    feed: (initialData && initialData.feed) || [],
    myEvents: (initialData && initialData.my_events) || [],
    discoballLottieUrl: (initialData && initialData.discoball_lottie_url) || null,
    discoballImageUrl: (initialData && initialData.discoball_image_url) || null,
    logoSvgUrl: (initialData && initialData.logo_svg_url) || null,
    lang: (typeof window !== "undefined" && window.localStorage && window.localStorage.getItem("byalah_lang")) || "ar",
  };
}

const initialData = buildInitialData();

function App() {
  const [path, setPath] = React.useState(getHashPath());
  const [globalState, setGlobalState] = React.useState(() => makeInitialGlobalState(initialData));

  React.useEffect(() => {
    const onHash = () => setPath(getHashPath());
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) window.location.hash = "#/";
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  React.useEffect(() => { window.scrollTo(0, 0); }, [path]);

  const { route, params } = matchRoute(path);

  React.useEffect(() => { if (route && route.title) document.title = route.title; }, [route && route.name]);

  if (!route) { React.useEffect(() => { window.location.hash = "#/"; }, []); return null; }

  const Page = route.component;
  // `data` is recomputed on each navigation, mirroring the server-side data_code.
  const data = route.getData ? route.getData(params) : {};

  return (
    <AnimatePresence mode="wait">
      <Page
        key={route.name + ":" + (params.id || "")}
        data={data}
        routeParams={params}
        globalState={globalState}
        setGlobalState={setGlobalState}
        initialData={initialData}
        api={api}
        storage={storage}
      />
    </AnimatePresence>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
