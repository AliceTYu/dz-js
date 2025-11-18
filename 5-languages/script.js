let answer = navigator.languages;

switch (answer[1]) {
  case "ru":
    console.log("Привет!");
    break;
  case "en":
    console.log("Hello!");
    break;
  case "de":
    console.log("Gutten tag!");
    break;
  case "jp":
    console.log("こんにちは");
    break;
  default:
    console.log("Извините, мы еще не выучили ваш язык.");
}
