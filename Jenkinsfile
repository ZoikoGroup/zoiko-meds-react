pipeline {
  agent none

  options {
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '5'))
    timeout(time: 30, unit: 'MINUTES')
  }

  stages {
    stage('Build') {
      agent { docker { image 'node:20' } }
      steps {
        sh '''
          set -e
          if   [ -f package-lock.json ]; then npm ci
          elif [ -f yarn.lock ];         then corepack enable && yarn install --frozen-lockfile
          elif [ -f pnpm-lock.yaml ];    then corepack enable && pnpm install --frozen-lockfile
          else                                npm install
          fi

          npm run build

          rm -rf site_output
          for d in out dist build; do
            if [ -f "$d/index.html" ]; then
              cp -r "$d" site_output
              echo "Using build output folder: $d"
              break
            fi
          done

          if [ ! -f site_output/index.html ]; then
            echo "ERROR: no static output found (looked for out/, dist/, build/ with index.html)."
            echo "For Next.js add  output: 'export'  to the next config."
            exit 1
          fi
        '''
        stash name: 'site', includes: 'site_output/**'
      }
    }

    stage('Deploy') {
      when { anyOf { branch 'main'; branch 'master' } }
      agent any
      steps {
        unstash 'site'
        script {
          def site = env.JOB_NAME.tokenize('/')[-2]
          sshagent(['web-vm-key']) {
            sh """
              rsync -az --delete -e "ssh -o StrictHostKeyChecking=no" \
                site_output/ deploy@34.67.225.106:/srv/sites/${site}/
            """
          }
        }
      }
    }
  }
}
