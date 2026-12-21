export const baseUrl = () => {
  switch (process.env.NODE_ENV) {
    case "development":
      //return "https://ke-complex-modifications.pqrs.org";
    return "http://localhost:3000/static";
  }

  return `${window.location.protocol}//${window.location.host}${window.location.pathname}`.replace(
    /\/$/,
    ""
  );
};
