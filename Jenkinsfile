pipeline {
  agent any

  environment {
    IMAGE_NAME = "omportfolio"
    IMAGE_TAG  = "${BUILD_NUMBER}"
    DEPLOYMENT = "omportfolio-deployment"
  }

  stages {
    stage('Checkout') {
      steps {
        // Pulls latest code from https://gitlab.com/software-product-development/omportfolio.git
        checkout scm
      }
    }

    stage('Install & Verify') {
      steps {
        sh 'npm ci'
        sh 'npx next typegen'
        sh 'npm run lint'
        sh 'npx tsc --noEmit'
      }
    }

    stage('Build Docker Image') {
      steps {
        sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
      }
    }

    stage('Load Image into Minikube') {
      steps {
        sh "minikube image load ${IMAGE_NAME}:${IMAGE_TAG}"
      }
    }

    stage('Deploy to Kubernetes') {
      steps {
        // Apply manifests with the freshly built image tag for a clean rolling update
        sh "sed 's|${IMAGE_NAME}:1.0|${IMAGE_NAME}:${IMAGE_TAG}|g' k8s/deployment.yaml | kubectl apply -f -"
        sh 'kubectl apply -f k8s/service.yaml'
        sh 'kubectl apply -f k8s/ingress.yaml'
        sh "kubectl rollout status deployment/${DEPLOYMENT} --timeout=120s"
      }
    }
  }

  post {
    success {
      echo "Deployed ${IMAGE_NAME}:${IMAGE_TAG} successfully!"
    }
    failure {
      echo "Pipeline failed — check the Jenkins console log for details."
    }
  }
}
