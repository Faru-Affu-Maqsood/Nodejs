import * as fs from 'fs/promises';

//Creating Directory/Folder

try
{
    // Creating Folder(s)
    // await fs.mkdir("D:\\nodejs");
    // await fs.mkdir("D:\\nodejs\\courses", { recursive: true });
    // await fs.mkdir("D:\\nodejs\\courses\\redux\\toolkit", { recursive: true });
    // console.log("Folder Created!");

    // Reading Folder/Files from a Folder
    // const files = await fs.readdir("D:\\nodejs");
    // for (const file of files)
    // {
    //     console.log(file);
    // }

    // Remove Folder/Directory
    // await fs.rmdir("D:\\nodejs\\courses\\redux");
    // console.log("Folder Removed");

    // Create and Write Files
    // await fs.writeFile("README.md", "Hello TOGuru");

    // Reading File
    // const data = await fs.readFile('README.md', 'utf-8');
    // console.log(data);

    // Appending into File
    // await fs.appendFile("README.md", "Nodejs is the best.");

    // Copy File
    // await fs.copyFile('README.md', 'info.txt');

    // Getting File Information
    const info = await fs.stat('info.txt');
    // console.log(info);
    // console.log(info.isDirectory());
    console.log(info.isFile());
} catch (err)
{
    console.log("Error Caught:", err);
}