pipeline {
    agent any

    stages {

        stage('Clone Repo') {
            steps {
                git 'https://github.com/YashSV-cloud/AWS-CI-CD-project.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t myapp .'
            }
        }

        stage('Push to DockerHub') {
            steps {
                sh '''
                docker tag myapp your-dockerhub-username/myapp
                docker push your-dockerhub-username/myapp
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                docker pull your-dockerhub-username/myapp
                docker run -d -p 80:3000 your-dockerhub-username/myapp
                '''
            }
        }
    }
}