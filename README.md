# Healthcare Symptom Checker (Node.js/Hugging Face)

A simple web application to check symptoms using a language model via the Hugging Face Inference API.

## 🚀 Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

* Node.js (LTS recommended)
* A Hugging Face User Access Token with **Read** permissions.

### Installation

1.  Clone the repository:
    ```bash
    git clone [https://github.com/YOUR-USERNAME/healthcare-symptom-checker.git](https://github.com/YOUR-USERNAME/healthcare-symptom-checker.git)
    cd healthcare-symptom-checker
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a file named `.env` in the project root and add your token:
    ```dotenv
    HUGGINGFACE_TOKEN=hf_YOUR_TOKEN_HERE
    ```

### Running the Project

```bash
node server.js
The server will run at http://localhost:3000.

Built by Arth Sanghvi | https://github.com/Arth7840