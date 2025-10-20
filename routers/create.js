import fs from "fs";
async function createFunction(todo) {
  //   let data = fs.readFileSync("./todo.json", "utf-8");
  //   console.log(JSON.parse(data));
  fs.readFile("./todo.json", (err, element) => {
    try {
      if (err) {
        throw new Error("Something went wrong");
      } else {
        let data = JSON.parse(element);
        data.push({ todo: todo, completed: false });
        let dataJSON = JSON.stringify(data);
        fs.writeFile("./todo.json", dataJSON, (err) => {
          if (err) {
            throw new Error("Something went wrong");
          } else {
            console.log("File modified successfully");
          }
        });
      }
    } catch (err) {
      console.error(err);
    }
  });
}
export { createFunction };
