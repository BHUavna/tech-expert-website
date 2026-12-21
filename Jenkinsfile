
pipeline {
    agent any

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
    }

    environment {
        IMAGE_NAME = 'tech-expert'
        IMAGE_TAG = "${BUILD_NUMBER}"
        CONTAINER_NAME = 'tech-expert-app'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME:$IMAGE_TAG .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    if docker container inspect $CONTAINER_NAME > /dev/null 2>&1; then
                        docker stop $CONTAINER_NAME
                        docker rm $CONTAINER_NAME
                    fi

                    docker run -d \
                    --name $CONTAINER_NAME \
                    --restart unless-stopped \
                    -p 8081:80 \
                    $IMAGE_NAME:$IMAGE_TAG
                '''
            }
        }

        stage('Verify Website') {
            steps {
                sh '''
                    docker ps
                    curl -f --retry 5 --retry-connrefused --retry-delay 2 http://localhost:8081
                '''
            }
        }
    }

    post {
        success {
            echo 'Website deployed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
