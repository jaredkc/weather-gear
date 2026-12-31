@app
weather-gear-ad92

@aws
runtime nodejs24.x
timeout 15
# concurrency 1
# memory 1152
# profile default
# region us-west-1

@http
/*
  method any
  src build/server

@static
folder build/client
