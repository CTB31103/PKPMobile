const toFile = async (filePath: string, name: string, type: string) => {
  let response = await fetch(filePath);
  let data = await response.blob();
  let metadata = {
    type: `image/${type}`,
  };
  let file = new File([data], name, metadata);
  return file;
};

export const isMyUrl = (fileName: string) => {
  return fileName.includes("http://localhost:5050/images");
};

export const toBase64 = async (
  filePath: string,
  name: string,
  type: string
): Promise<string> => {
  const file = await toFile(filePath, name, type);
  // console.log(name);
  // console.log(``);
  return new Promise((resolve) => {
    let fileInfo;
    let baseURL = "";
    // Make new FileReader
    let reader = new FileReader();

    // Convert the file to base64 text
    reader.readAsDataURL(file);

    // on reader load somthing...
    reader.onload = () => {
      // Make a fileInfo Object
      baseURL = reader.result as string;
      // console.log(type);
      resolve(baseURL);
    };
  });
};
