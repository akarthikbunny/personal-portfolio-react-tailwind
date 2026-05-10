import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { fileURLToPath } from 'url';
// "@/ is an alias to the src/ directory, so you can import files from there without using relative paths. For example, you can import a component like this: import MyComponent from '@/components/MyComponent';"
// https://vite.dev/config/

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// fileURLToPath() --> Convert file URL → normal filesystem path
// fileURLToPath(file:///C:/project/vite.config.js) --> C:\project\vite.config.js

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve : {
    alias : {
      // "@" : "C:\\Users\\arige\\Desktop\\dev-personal-portfolio\\src"
      "@" : path.resolve(__dirname, "./src") // This line creates an alias "@" that points to the "src" directory. You can use this alias in your import statements to simplify the paths. For example, instead of writing import MyComponent from '../../components/MyComponent', you can write import MyComponent from '@/components/MyComponent'. This makes your code cleaner and easier to maintain, especially as your project grows and you have many nested directories.
    },
  },
});

//why aliases ?? suppose file is here: src/pages/dashboard/settings/Profile.jsx
// and you want: src/components/Button.jsx
// You may need: import Button from "../../../../components/Button" without aliases
//With Alias --> import Button from "@/components/Button" (much cleaner and easier to read and always predictable regardless of the file's location in the directory structure)

// 'dirname' is not defined in ES modules. To get the directory name of the current module, you can use the following code:

// import { fileURLToPath } from 'url';
// import { dirname } from 'path';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// This code uses the 'fileURLToPath' function from the 'url' module to convert the module's URL to a file path, and then uses the 'dirname' function from the 'path' module to get the directory name. You can then use '__dirname' in your code as needed.

