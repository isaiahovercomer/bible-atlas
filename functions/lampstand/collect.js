// Reuse the interactive map without following the default redirect to /lamp/.
export const onRequest = async ({request,env}) => {
  const url = new URL('/lampstand/', request.url);
  return env.ASSETS.fetch(new Request(url, request));
};
