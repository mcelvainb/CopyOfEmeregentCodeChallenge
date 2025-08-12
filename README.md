# CopyOfEmeregentCodeChallenge
just copying the Emergent code challenge


Thanks for applying to Emergent Software! We have a small code challenge for you to complete before your interview. We’ll review it and use it as a source of conversation about coding, so be prepared to talk about why you approached the problem the way you did and how you could have done it differently.

Our goal with giving you homework is to allow you to write code in a low stress environment on your own computer. We realize we’re asking you to do this in your personal time, but we prefer this format over a long session of whiteboarding code in an interview.

You should not spend more than 4 hours on this challenge. If you reach the 4-hour mark and are not finished, just turn it in as-is and let us know what you would have done with more time.

The Challenge
An imaginary company stores a list of software products they use. They have stored the name and version of each product. They have asked us to create a simple website where users can type in a version number and receive a list of software products that are greater than the version they entered. If the user enters an invalid version, they should be notified that the version is not valid.

The software versions are stored as a string in a custom version format which has 5 parts stored as the format [major].[minor].[patch].[build].[compilation]. Each version part will always be non-negative integers. You may see versions like “2”, “1.5”, or “2.12.4.0.6”. The period is only used as a separator and does not represent a decimal point – 1.5 does not mean one and a half.

"2" == "2.0" == "2.0.0" == "2.0.0.0" == "2.0.0.0.0"
"2" < "2.0.0.0.1"
"2" < "2.1"
"2.0.1" < "2.1.0"
The imaginary company stores the software list as a C# object (provided below) that you can simply drop into your code – no need to call a database or REST service. This list of software is just a sample, assume the company will eventually switch to getting list from a database with thousands of softwares.

This site will be publicly available, so user authentication will not be required.

Your Approach
Please update this section of the readme to describe the approach you took to coding this app. ok, here goes I'll update it but my basic plan for creating this.

I'll start by setting up an API, I know this is wanted in .NET Core so I'll start with that and push a branch that will build and just have a sample endpoint to get code deployed and a base to work on.
Next I'll add data using the class provided in a separate datalayer so it can be converted to a database layer later. NOTE: I know I split up the classes below which was not required, but I think the way that I set it up, provides a better structure for when a database connection would eventually be added, and I could go even further to have further context, and output models.
Add a logic layer so we aren't doing logic in the controller or in the datalayer, since we don't want to perform complex logic with queries to the database that are hard to maintain and we don't want to potentially expose logic through the API.
Next I'll make a frontend, Next.js since I'm most familiar with that but I know there are other frameworks like Vite that could potentially do it better. I'll keep it very basic and use Axios since it is a public resource for sending requests to APIs.
Explanation of my use of AI: I use it as a brainstorming and research tool. For example, it suggested using the System.Version for comparison which doesn't work after reading the docs shortly because the built in Version doesn't accept a single digit or 5 part versions. But that research did expose in the docs the Dictionary Tuple which I did eventually use, so it pointed me in the right direction to research without but still giving me a chance to think about the use case when the AI gives the wrong answer. I also use it to help me with setup, writing small pieces of code once I'm sure I know what needs to be done so I can easily confirm through code reveiw what code I am running and building.

Software Product List
public class Software
{
    public string Name { get; set; }
    public string Version { get; set; }
}

public static class SoftwareManager
{
    public static IEnumerable<Software> GetAllSoftware()
    {
        return new List<Software>
        {
            new Software
            {
                Name = "MS Word",
                Version = "13.2.1"
            },
            new Software
            {
                Name = "AngularJS",
                Version = "1.7.1"
            },
            new Software
            {
                Name = "Angular",
                Version = "13"
            },
            new Software
            {
                Name = "React",
                Version = "0.0.5"
            },
            new Software
            {
                Name = "Vue.js",
                Version = "2.6"
            },
            new Software
            {
                Name = "Visual Studio",
                Version = "17.0.31919.166.0"
            },
            new Software
            {
                Name = "Visual Studio",
                Version = "16.11.9.3.55"
            },
            new Software
            {
                Name = "Visual Studio Code",
                Version = "1.63"
            },
            new Software
            {
                Name = "Blazor",
                Version = "3.2.0"
            }
        };
    }
}
