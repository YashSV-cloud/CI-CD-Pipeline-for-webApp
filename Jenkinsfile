pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "yash6163/ci-cd-demo"
    }

    stages {

        stage('Clone Code') {
            steps {
                git 'https://github.com/YashSV-cloud/CI-CD-Pipeline-for-webApp.git'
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
                sh 'node test/test.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $DOCKER_IMAGE .'
            }
        }

        stage('Login to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'docker-hub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh 'echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin'
                }
            }
        }

        stage('Push Image') {
            steps {
                sh 'docker push $DOCKER_IMAGE'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                docker stop ci-cd-container || true
                docker rm ci-cd-container || true
                docker run -d -p 3000:3000 --name ci-cd-container $DOCKER_IMAGE
                '''
            }
        }
    }
}