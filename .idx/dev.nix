# To learn more about how to use Nix to configure your environment
# see: https://developers.google.com/idx/guides/customize-idx-env
{ pkgs, ... }: {
  # Which nixpkgs channel to use.
  channel = "stable-24.05"; # or "unstable"
  # Use https://search.nixos.org/packages to find packages
  packages = [
    # Installs Node.js 22
    pkgs.nodejs_22
  ];
  # Sets environment variables in the workspace
  env = {
    # Replace with your actual MongoDB connection string
    MONGO_URI = "mongodb+srv://shahnishil1012:MSgKUZNR6NBWmEeV@cluster0.zkfh6.mongodb.net/KataSweetShop?retryWrites=true&w=majority&appName=Cluster0";
    # Replace with a secure, secret key for signing JWTs
    JWT_KEY = "2a900ce09f84d7ce16740a28e473c1cc";
  };
  idx = {
    # Search for the extensions you want on https://open-vsx.org/ and use "publisher.id"
    extensions = [
      "google.gemini-cli-vscode-ide-companion"
    ];
    # Enable previews
    previews = {
      enable = true;
      previews = {
        web = {
          # Runs the frontend development server
          command = ["npm" "run" "dev" "--" "--port" "$PORT"];
          manager = "web";
          # Sets the current working directory for the command
          cwd = "frontend";
        };
      };
    };
    # Workspace lifecycle hooks
    workspace = {
      # Runs when a workspace is first created
      onCreate = {
        # Install frontend dependencies
        frontend-install = "cd frontend && npm install";
        # Install backend dependencies
        backend-install = "cd backend && npm install";
      };
      # Runs when the workspace is (re)started
      onStart = {
        # Start the backend server
        backend-server = "cd backend && npm start";
      };
    };
  };
}
