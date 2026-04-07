pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "yash6163/web-cicd"
    }

    stages {

        stage('Clone Code') {
            steps {
                git 'https://github.com/YashSV-cloud/CI-CD-Pipeline-for-a-Web-Application.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('app') {
                    sh 'npm install'
                }
            }
        }

        stage('Run Tests') {
            steps {
                dir('app') {
                    sh 'node server.js &'
                    sleep 5
                    sh 'npm test'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t web-cicd .'
            }
        }

        stage('Push to DockerHub') {
            steps {
                withCredentials([string(credentialsId: 'dckr_pat_ZgRSesI1XXsBBcRZLcGTrnGs2Xo', variable: 'PASS')]) {
                    sh 'docker login -u yash6163 -p dckr_pat_ZgRSesI1XXsBBcRZLcGTrnGs2Xo'
                    sh 'docker push web-cicd'
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sh '''
                docker stop ci-cd-container || true
                docker rm ci-cd-container || true
                docker run -d -p 3000:3000 --name ci-cd-container web-cicd
                '''
            }
        }
    }
}