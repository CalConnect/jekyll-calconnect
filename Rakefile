require "bundler/gem_tasks"
require "rake/testtask"

task default: :test

desc "Run tests"
task :test do
  puts "Running tests..."
  # Add test commands here
end

desc "Build the example site"
task :build_example do
  Dir.chdir("example") do
    sh "bundle exec jekyll build"
  end
end

desc "Serve the example site"
task :serve_example do
  Dir.chdir("example") do
    sh "bundle exec jekyll serve"
  end
end
