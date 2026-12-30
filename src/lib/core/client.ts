export const getData = async (api: string) => {
  try {
    const res = await fetch(api);
    return res.json();

  } catch (error) {
    console.log('error')
    return error
  }

};