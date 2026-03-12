# frozen_string_literal: true

require "jekyll/calconnect/version"
require "jekyll/calconnect/configuration"

Jekyll::External.require_with_graceful_fail "jekyll-sass-converter"

module Jekyll
  module CalConnect
    class Error < StandardError; end

    class << self
      def init(site)
        @site = site
        Configuration.setup(site)
      end

      def site
        @site
      end
    end
  end
end

Jekyll::Hooks.register :site, :after_init do |site|
  Jekyll::CalConnect.init(site)
end
